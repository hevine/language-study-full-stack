import { type KeyboardEvent as ReactKeyboardEvent, useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../api';
import LanguageSwitch from '../components/LanguageSwitch';
import MaterialsCard from '../components/MaterialsCard';
import ExamImportCard from '../components/ExamImportCard';
import VoiceStudio from '../components/VoiceStudio';
import MemoryPanel from '../components/agent/MemoryPanel';
import { Field, Switch } from '@waiyubaodian/ui-kit';
import { Banner, Loading, SectionCard } from '../components/ui';
import { Dropdown } from '@waiyubaodian/ui-kit';
import { useApp } from '../store';
import { THEMES, themeById } from '@waiyubaodian/ui-kit/theme';
import type {
  AsrPoolKey,
  LlmKeyStatus,
  LlmPack,
  LlmPoolKey,
  LlmProviderOption,
  LocalAsrStatus,
  SettingsResponse,
} from '../types';

type SettingsTab = 'model' | 'voice' | 'materials' | 'profile' | 'memory' | 'appearance' | 'privacy';

/** 设置页按功能分组：顺序即 tab 顺序，hint 显示在 tab 条下方 */
const TABS: Array<{ id: SettingsTab; label: string; hint: string }> = [
  {
    id: 'model',
    label: '模型线路',
    hint: '配置大模型 Key、轮换优先级与连接测试；某条失败会自动切到下一条。',
  },
  {
    id: 'voice',
    label: '音色与朗读',
    hint: '管理与试听音色，按语种隔离；单词、长难句、精读、听力可各用不同声音。',
  },
  {
    id: 'materials',
    label: '教材与真题',
    hint: '上传本机教材 PDF 与真题原卷，解析后进入内置题库。',
  },
  {
    id: 'profile',
    label: '个人与计划',
    hint: '修改称呼、查看当前学习计划，或重新生成 / 归档计划。',
  },
  {
    id: 'memory',
    label: 'AI 记忆',
    hint: '看它记住了你什么、打算怎么教你；每一条都能删，情景记录可一键清空。',
  },
  {
    id: 'appearance',
    label: '外观与语种',
    hint: '切换学习语种与主题配色；每种语种可以保留自己的配色。',
  },
  {
    id: 'privacy',
    label: '隐私与数据',
    hint: 'Key 的加密方式、主密钥位置，以及本机数据库的存放说明。',
  },
];

const STATUS_TEXT: Record<LlmKeyStatus, string> = {
  ready: '可用',
  cooling: '冷却中',
  exhausted: '额度用尽',
  invalid: 'Key 失效',
  unset: '待填写',
};

function hostOf(url: string): string {
  try {
    return new URL(url).host;
  } catch {
    return url.replace(/^https?:\/\//, '').split('/')[0];
  }
}

/** token 数用千分位：5,000,000 比 5000000 好读 */
function fmtInt(value: number): string {
  return Math.round(value).toLocaleString('en-US');
}

/** 本地兜底线路（跑在本机的 SenseVoice）：不需要 Key，由应用按需拉起服务 */
function isLocalLine(url: string): boolean {
  try {
    const host = new URL(url).hostname;
    return host === '127.0.0.1' || host === 'localhost' || host === '::1';
  } catch {
    return false;
  }
}

/** 冷却剩余时间用本地时钟算，服务端时间戳为基准（LLM / ASR 号池通用） */
function cooldownText(key: { cooldownUntil: string | null }, now: number): string {
  if (!key.cooldownUntil) return '';
  const seconds = Math.max(0, Math.ceil((Date.parse(key.cooldownUntil) - now) / 1000));
  if (seconds <= 0) return '即将恢复';
  if (seconds < 60) return `${seconds} 秒后恢复`;
  if (seconds < 3600) return `${Math.ceil(seconds / 60)} 分钟后恢复`;
  const date = new Date(key.cooldownUntil);
  const hm = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  return `${date.getMonth() + 1}/${date.getDate()} ${hm} 恢复`;
}

/** 本地识别耗时：几百毫秒和几十秒要看起来不一样 */
function formatElapsed(ms: number): string {
  if (ms < 1000) return `${Math.max(1, Math.round(ms))} 毫秒`;
  if (ms < 60_000) return `${(ms / 1000).toFixed(ms < 10_000 ? 2 : 1)} 秒`;
  return `${Math.floor(ms / 60_000)} 分 ${Math.round((ms % 60_000) / 1000)} 秒`;
}

/** 相对时间：让「上次识别」看得出新鲜度 */
function formatAgo(atMs: number, now: number): string {
  const sec = Math.max(0, Math.round((now - atMs) / 1000));
  if (sec < 10) return '刚刚';
  if (sec < 60) return `${sec} 秒前`;
  if (sec < 3600) return `${Math.floor(sec / 60)} 分钟前`;
  if (sec < 86_400) return `${Math.floor(sec / 3600)} 小时前`;
  return `${Math.floor(sec / 86_400)} 天前`;
}

function formatSpan(sec: number): string {
  if (sec < 60) return `${sec} 秒`;
  if (sec < 3600) return `${Math.floor(sec / 60)} 分钟`;
  const hours = Math.floor(sec / 3600);
  const minutes = Math.floor((sec % 3600) / 60);
  return minutes ? `${hours} 小时 ${minutes} 分` : `${hours} 小时`;
}

const ASR_LANG_TEXT: Record<string, string> = {
  en: '英语',
  ja: '日语',
  ko: '韩语',
  zh: '中文',
  yue: '粤语',
  auto: '自动',
};

export default function SettingsPage() {
  const { plan, reload, language, theme, setTheme, resetTheme, autoTheme } = useApp();
  const navigate = useNavigate();
  const currentTheme = themeById(theme);

  const [settings, setSettings] = useState<SettingsResponse | null>(null);
  const [displayName, setDisplayName] = useState('');
  const [message, setMessage] = useState<{ tone: 'teal' | 'danger'; text: string; detail?: string } | null>(null);

  /* 功能分组：用 ?tab= 记住当前分组，刷新或分享链接都能直接落到同一组 */
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedTab = searchParams.get('tab');
  const activeTab: SettingsTab = TABS.some((item) => item.id === requestedTab)
    ? (requestedTab as SettingsTab)
    : 'model';
  // 访问过的分组保留挂载，来回切换不会丢掉表单草稿、上传列表与音色试听状态
  const [visited, setVisited] = useState<SettingsTab[]>([activeTab]);
  useEffect(() => {
    setVisited((prev) => (prev.includes(activeTab) ? prev : [...prev, activeTab]));
  }, [activeTab]);
  const activeMeta = TABS.find((item) => item.id === activeTab) ?? TABS[0];

  const selectTab = (id: SettingsTab) => {
    if (id === activeTab) return;
    // 先挂载再切，避免第一次进入某分组时出现一帧空白
    setVisited((prev) => (prev.includes(id) ? prev : [...prev, id]));
    const next = new URLSearchParams(searchParams);
    next.set('tab', id);
    setSearchParams(next, { replace: true });
    setMessage(null);
  };

  const onTabKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const offset = event.key === 'ArrowRight' ? 1 : -1;
    const next = TABS[(index + offset + TABS.length) % TABS.length];
    selectTab(next.id);
    document.getElementById(`settings-tab-${next.id}`)?.focus();
  };

  /* 新增线路的表单 */
  const [adding, setAdding] = useState(false);
  const [providerId, setProviderId] = useState('');
  const [baseUrl, setBaseUrl] = useState('');
  const [model, setModel] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [keyLabel, setKeyLabel] = useState('');
  const [persist, setPersist] = useState(true);
  const [remoteModels, setRemoteModels] = useState<string[]>([]);
  const [loadingModels, setLoadingModels] = useState(false);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [busyKey, setBusyKey] = useState<string | null>(null);

  /* 冷却倒计时每秒刷新一次 */
  const [now, setNow] = useState(Date.now());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editKeyValue, setEditKeyValue] = useState('');

  /* 资源包：录入表单 + 余量校正编辑 */
  const [packAdding, setPackAdding] = useState(false);
  const [packLabel, setPackLabel] = useState('');
  const [packModel, setPackModel] = useState('*');
  const [packTokens, setPackTokens] = useState('');
  const [packExpiry, setPackExpiry] = useState('');
  const [busyPack, setBusyPack] = useState<string | null>(null);
  const [packEditId, setPackEditId] = useState<string | null>(null);
  const [packEditTokens, setPackEditTokens] = useState('');

  /* 语音识别（录音转写）号池 */
  const [asrAdding, setAsrAdding] = useState(false);
  const [asrLabel, setAsrLabel] = useState('');
  const [asrBaseUrl, setAsrBaseUrl] = useState('');
  const [asrModel, setAsrModel] = useState('');
  const [asrKey, setAsrKey] = useState('');
  const [asrPersist, setAsrPersist] = useState(true);
  const [savingAsr, setSavingAsr] = useState(false);
  const [asrBusyKey, setAsrBusyKey] = useState<string | null>(null);
  const [asrEditingId, setAsrEditingId] = useState<string | null>(null);
  const [asrEditKey, setAsrEditKey] = useState('');
  /* 本地兜底服务（跑在本机的 SenseVoice）的实时状态；localTick 用来手动刷新 */
  const [localAsr, setLocalAsr] = useState<LocalAsrStatus | null>(null);
  const [localBusy, setLocalBusy] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [localTick, setLocalTick] = useState(0);

  const apply = (llm: SettingsResponse['llm']) => setSettings((prev) => (prev ? { ...prev, llm } : prev));
  const applyAsr = (asr: SettingsResponse['asr']) => setSettings((prev) => (prev ? { ...prev, asr } : prev));

  useEffect(() => {
    api
      .settings()
      .then((response) => {
        setSettings(response);
        setDisplayName(response.profile.displayName);
      })
      .catch((err: Error) => setMessage({ tone: 'danger', text: err.message }));
  }, []);

  const asr = settings?.asr;

  const addAsrLine = async () => {
    if (!asrBaseUrl.trim() || !asrKey.trim()) {
      setMessage({ tone: 'danger', text: 'Base URL 与 API Key 都要填。' });
      return;
    }
    setSavingAsr(true);
    setMessage(null);
    try {
      const result = await api.addAsrKey({
        label: asrLabel.trim() || undefined,
        baseUrl: asrBaseUrl.trim(),
        model: asrModel.trim() || asr?.suggestion?.model || 'whisper-1',
        apiKey: asrKey.trim(),
        persist: asrPersist,
      });
      applyAsr(result.asr);
      setAsrLabel('');
      setAsrBaseUrl('');
      setAsrModel('');
      setAsrKey('');
      setAsrAdding(false);
      setMessage({
        tone: 'teal',
        text: asrPersist
          ? '识别线路已加入号池，Key 已加密写入本机数据库。'
          : '线路已加入，Key 只存在内存里 —— 下次重启需要重新填写。',
      });
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    } finally {
      setSavingAsr(false);
    }
  };

  const testAsrLine = async (key: AsrPoolKey) => {
    setAsrBusyKey(key.id);
    setMessage(null);
    try {
      const result = await api.testAsrKey(key.id);
      setMessage({
        tone: result.ok ? 'teal' : 'danger',
        text: result.ok
          ? `「${key.label}」连接成功，用时 ${result.latencyMs} ms。${result.text ? ` 识别到「${result.text}」` : ''}`
          : `「${key.label}」连接失败：${result.message}`,
        detail: result.ok ? undefined : result.snippet,
      });
      await refresh();
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    } finally {
      setAsrBusyKey(null);
    }
  };

  const toggleAsrLine = async (key: AsrPoolKey) => {
    setAsrBusyKey(key.id);
    try {
      const result = await api.updateAsrKey(key.id, { enabled: !key.enabled });
      applyAsr(result.asr);
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    } finally {
      setAsrBusyKey(null);
    }
  };

  const resetAsrLine = async (key: AsrPoolKey) => {
    setAsrBusyKey(key.id);
    try {
      const result = await api.resetAsrKey(key.id);
      applyAsr(result.asr);
      setMessage({ tone: 'teal', text: `「${key.label}」已解除冷却，可以重新参与轮换。` });
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    } finally {
      setAsrBusyKey(null);
    }
  };

  const removeAsrLine = async (key: AsrPoolKey) => {
    if (!window.confirm(`删除识别线路「${key.label}」？保存在本机的那份 Key 也会一起抹掉。`)) return;
    setAsrBusyKey(key.id);
    try {
      const result = await api.deleteAsrKey(key.id);
      applyAsr(result.asr);
      setMessage({ tone: 'teal', text: '识别线路已删除。' });
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    } finally {
      setAsrBusyKey(null);
    }
  };

  const replaceAsrKey = async (key: AsrPoolKey) => {
    if (!asrEditKey.trim()) return;
    setAsrBusyKey(key.id);
    try {
      const result = await api.updateAsrKey(key.id, { apiKey: asrEditKey.trim() });
      applyAsr(result.asr);
      setAsrEditKey('');
      setAsrEditingId(null);
      setMessage({ tone: 'teal', text: `「${key.label}」的 Key 已更新并重新加密保存。` });
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    } finally {
      setAsrBusyKey(null);
    }
  };

  const moveAsr = async (index: number, direction: -1 | 1) => {
    const ids = asrKeys.filter((k) => k.source === 'db').map((k) => k.id);
    const currentId = asrKeys[index]?.id;
    const target = ids.indexOf(currentId);
    const swapWith = target + direction;
    if (target < 0 || swapWith < 0 || swapWith >= ids.length) return;
    [ids[target], ids[swapWith]] = [ids[swapWith], ids[target]];
    try {
      const result = await api.reorderAsrKeys(ids);
      applyAsr(result.asr);
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    }
  };

  const keys = settings?.llm.keys ?? [];
  const packs = settings?.llm.packs ?? [];
  const asrKeys = settings?.asr?.keys ?? [];
  const asrCooling = asrKeys.some((key) => key.status === 'cooling' || key.status === 'exhausted' || key.status === 'invalid');
  const cooling = keys.some((key) => key.status === 'cooling' || key.status === 'exhausted' || key.status === 'invalid');

  useEffect(() => {
    if (!cooling && !asrCooling) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [cooling, asrCooling]);

  /* 本地兜底线路：只在号池里确实有这条、且语音分组已挂载时轮询，
     避免用户根本没用到兜底时为它发请求。 */
  const hasLocalLine = asrKeys.some((key) => isLocalLine(key.baseUrl));
  const voiceMounted = visited.includes('voice');

  useEffect(() => {
    if (!hasLocalLine || !voiceMounted) {
      setLocalAsr(null);
      return;
    }
    let alive = true;
    const tick = async () => {
      try {
        const status = await api.localAsrStatus();
        if (alive) setLocalAsr(status);
      } catch {
        // 状态读不到不该打断设置页；保留上一次的值，由界面显示「未知」
      }
    };
    void tick();
    const timer = window.setInterval(tick, 6000);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, [hasLocalLine, voiceMounted, localTick]);

  const startLocal = async () => {
    setLocalBusy(true);
    setLocalError(null);
    try {
      setLocalAsr(await api.startLocalAsr());
    } catch (err) {
      setLocalError((err as Error).message);
    } finally {
      setLocalBusy(false);
    }
  };

  const providers = settings?.llm.providers ?? [];
  const activeProvider: LlmProviderOption | null = useMemo(
    () => providers.find((item) => item.id === providerId) ?? null,
    [providers, providerId],
  );

  const pickProvider = (provider: LlmProviderOption) => {
    setProviderId(provider.id);
    setBaseUrl(provider.baseUrl);
    setModel(provider.defaultModel);
    setRemoteModels([]);
    setMessage(null);
  };

  const refresh = async () => {
    const response = await api.settings();
    setSettings(response);
    return response;
  };

  const add = async () => {
    if (!baseUrl.trim() || !model.trim() || !apiKey.trim()) {
      setMessage({ tone: 'danger', text: 'Base URL、模型名、API Key 都要填。' });
      return;
    }
    setSaving(true);
    setMessage(null);
    try {
      const result = await api.addKey({
        providerId: providerId || undefined,
        label: keyLabel.trim() || undefined,
        baseUrl,
        model,
        apiKey,
        persist,
      });
      apply(result.llm);
      setApiKey('');
      setKeyLabel('');
      setAdding(false);
      setMessage({
        tone: 'teal',
        text: persist
          ? '线路已加入号池，Key 已加密写入本机数据库。'
          : '线路已加入，Key 只存在内存里 —— 下次重启需要重新填写。',
      });
      await reload().catch(() => undefined);
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    } finally {
      setSaving(false);
    }
  };

  const fetchModels = async () => {
    setLoadingModels(true);
    setMessage(null);
    try {
      const result = await api.llmModels({ baseUrl, apiKey: apiKey || undefined, providerId });
      setRemoteModels(result.models);
      setMessage({
        tone: 'teal',
        text:
          result.count > 0
            ? `拉取到 ${result.count} 个可用模型，从下面的下拉里挑一个。`
            : '平台返回了空列表，直接手填模型名即可。',
      });
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    } finally {
      setLoadingModels(false);
    }
  };

  const testDraft = async () => {
    setTesting(true);
    setMessage(null);
    try {
      const result = await api.testLlm({ baseUrl, model, apiKey, providerId });
      setMessage({
        tone: result.ok ? 'teal' : 'danger',
        text: result.ok ? `连接成功，响应 ${result.latencyMs} ms。` : `连接失败：${result.message}`,
        detail: result.ok ? undefined : result.snippet,
      });
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    } finally {
      setTesting(false);
    }
  };

  const testKey = async (key: LlmPoolKey) => {
    setBusyKey(key.id);
    setMessage(null);
    try {
      const result = await api.testKey(key.id);
      setMessage({
        tone: result.ok ? 'teal' : 'danger',
        text: result.ok
          ? `「${key.label}」连接成功，响应 ${result.latencyMs} ms。`
          : `「${key.label}」连接失败：${result.message}`,
        detail: result.ok ? undefined : result.snippet,
      });
      await refresh();
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    } finally {
      setBusyKey(null);
    }
  };

  const toggleKey = async (key: LlmPoolKey) => {
    setBusyKey(key.id);
    try {
      const result = await api.updateKey(key.id, { enabled: !key.enabled });
      apply(result.llm);
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    } finally {
      setBusyKey(null);
    }
  };

  const resetKey = async (key: LlmPoolKey) => {
    setBusyKey(key.id);
    try {
      const result = await api.resetKey(key.id);
      apply(result.llm);
      setMessage({ tone: 'teal', text: `「${key.label}」已解除冷却，可以重新参与轮换。` });
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    } finally {
      setBusyKey(null);
    }
  };

  const removeKey = async (key: LlmPoolKey) => {
    if (!window.confirm(`删除线路「${key.label}」？保存在本机的那份 Key 也会一起抹掉。`)) return;
    setBusyKey(key.id);
    try {
      const result = await api.deleteKey(key.id);
      apply(result.llm);
      setMessage({ tone: 'teal', text: '线路已删除。' });
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    } finally {
      setBusyKey(null);
    }
  };

  const move = async (index: number, direction: -1 | 1) => {
    const ids = keys.filter((key) => key.source === 'db').map((key) => key.id);
    const currentId = keys[index]?.id;
    const target = ids.indexOf(currentId);
    const swapWith = target + direction;
    if (target < 0 || swapWith < 0 || swapWith >= ids.length) return;
    [ids[target], ids[swapWith]] = [ids[swapWith], ids[target]];
    try {
      const result = await api.reorderKeys(ids);
      apply(result.llm);
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    }
  };

  const replaceKey = async (key: LlmPoolKey) => {
    if (!editKeyValue.trim()) return;
    setBusyKey(key.id);
    try {
      const result = await api.updateKey(key.id, { apiKey: editKeyValue.trim() });
      apply(result.llm);
      setEditKeyValue('');
      setEditingId(null);
      setMessage({ tone: 'teal', text: `「${key.label}」的 Key 已更新并重新加密保存。` });
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    } finally {
      setBusyKey(null);
    }
  };

  const saveProfile = async () => {
    setSaving(true);
    setMessage(null);
    try {
      const response = await api.saveSettings({ displayName });
      setSettings(response);
      setMessage({ tone: 'teal', text: '称呼已保存。' });
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    } finally {
      setSaving(false);
    }
  };

  const archive = async () => {
    if (!plan) return;
    if (!window.confirm('归档当前计划后，历史记录会保留，但今天的任务不再显示。确定继续？')) return;
    await api.archivePlan(plan.id);
    await reload();
    navigate('/setup');
  };

  /* ---------- 资源包 ---------- */

  const addPackLine = async () => {
    const tokens = Number(packTokens.replace(/[^\d]/g, ''));
    if (!packLabel.trim() || !tokens || !packExpiry.trim()) {
      setMessage({ tone: 'danger', text: '包名、总额（token 数）与到期日期都要填。' });
      return;
    }
    setBusyPack('new');
    setMessage(null);
    try {
      const result = await api.addPack({
        label: packLabel.trim(),
        model: packModel.trim() === '*' ? undefined : packModel.trim(),
        initialTokens: tokens,
        expiresAt: packExpiry.trim(),
      });
      apply(result.llm);
      setPackLabel('');
      setPackTokens('');
      setPackExpiry('');
      setPackAdding(false);
      setMessage({ tone: 'teal', text: `资源包「${result.pack.label}」已入池：余量按本系统消耗估算，快到期的包会优先被调度消耗。` });
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    } finally {
      setBusyPack(null);
    }
  };

  const correctPack = async (pack: LlmPack) => {
    const tokens = Number(packEditTokens.replace(/[^\d]/g, ''));
    if (!tokens) {
      setMessage({ tone: 'danger', text: '把控制台里的当前余量填进来（纯数字）。' });
      return;
    }
    setBusyPack(pack.id);
    try {
      const result = await api.updatePack(pack.id, { initialTokens: tokens });
      apply(result.llm);
      setPackEditId(null);
      setPackEditTokens('');
      setMessage({ tone: 'teal', text: `「${pack.label}」已按控制台余量重新对齐，之后的消耗从这里往下扣。` });
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    } finally {
      setBusyPack(null);
    }
  };

  const togglePack = async (pack: LlmPack) => {
    setBusyPack(pack.id);
    try {
      const result = await api.updatePack(pack.id, { enabled: !pack.enabled });
      apply(result.llm);
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    } finally {
      setBusyPack(null);
    }
  };

  const removePack = async (pack: LlmPack) => {
    if (!window.confirm(`删除资源包「${pack.label}」？只删记录，不影响平台账户。`)) return;
    setBusyPack(pack.id);
    try {
      const result = await api.deletePack(pack.id);
      apply(result.llm);
      setMessage({ tone: 'teal', text: '资源包已删除。' });
    } catch (err) {
      setMessage({ tone: 'danger', text: (err as Error).message });
    } finally {
      setBusyPack(null);
    }
  };

  if (!settings) return <Loading text="读取设置…" />;

  const { llm } = settings;
  const configured = llm.configured;
  const modelOptions = activeProvider?.models ?? [];
  const masterKeyHint =
    llm.storage.masterKeySource === 'env'
      ? '主密钥来自环境变量 LLM_MASTER_KEY（不落盘）'
      : llm.storage.masterKeySource === 'file'
        ? `主密钥在 ${llm.storage.masterKeyPath}（权限 600）`
        : `主密钥已生成到 ${llm.storage.masterKeyPath}（权限 600）`;

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="eyebrow">Settings</div>
          <h1>设置</h1>
          <div className="page-sub">按功能分组切换：模型、音色、资料、计划、外观与隐私。数据只保存在本机。</div>
        </div>
        <span className={`chip ${configured ? 'chip-ok' : 'chip-gold'}`}>
          {configured
            ? `号池 ${llm.summary.ready}/${llm.summary.total} 可用${
                llm.summary.activeModel ? ` · ${llm.summary.activeModel}` : ''
              }`
            : '演示模式 · 内置题库'}
        </span>
      </div>

      {message ? (
        <div style={{ marginBottom: 16 }}>
          <Banner tone={message.tone}>
            {message.text}
            {message.detail ? <span className="banner-detail">平台原话：{message.detail}</span> : null}
          </Banner>
        </div>
      ) : null}

      <div className="settings-tabs" role="tablist" aria-label="设置功能分组">
        {TABS.map((tab, index) => (
          <button
            key={tab.id}
            id={`settings-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`settings-pane-${tab.id}`}
            tabIndex={activeTab === tab.id ? 0 : -1}
            className={`settings-tab${activeTab === tab.id ? ' active' : ''}`}
            onClick={() => selectTab(tab.id)}
            onKeyDown={(event) => onTabKeyDown(event, index)}
          >
            <span className="settings-tab-label">{tab.label}</span>
            {tab.id === 'model' && llm.summary.total > 0 ? (
              <span className="settings-tab-badge">{llm.summary.total}</span>
            ) : null}
          </button>
        ))}
      </div>

      <div className="settings-context">
        <strong>{activeMeta.label}</strong>
        <span>{activeMeta.hint}</span>
      </div>

      {visited.includes('model') ? (
        <div
          className="settings-pane"
          id="settings-pane-model"
          role="tabpanel"
          aria-labelledby="settings-tab-model"
          hidden={activeTab !== 'model'}
        >
          <SectionCard
            title="模型 Key 池"
            extra={<span className="hint">从上到下依次尝试 · 失败自动切换</span>}
          >
            <div className="pool-bar">
              <span className={`chip ${llm.summary.ready > 0 ? 'chip-ok' : 'chip-gold'}`}>
                {llm.summary.ready} 条可用
              </span>
              <span className="chip">共 {llm.summary.total} 条</span>
              {llm.summary.cooling > 0 ? <span className="chip chip-gold">{llm.summary.cooling} 条冷却中</span> : null}
              <span className="hint">
                {llm.summary.activeLabel
                  ? `当前优先：${llm.summary.activeLabel} · ${llm.summary.activeModel ?? ''}`
                  : '当前没有可用线路，生成任务会回退到内置题库'}
              </span>
            </div>

            <div className="key-list">
              {keys.length === 0 ? (
                <div className="key-empty">
                  还没有任何线路。把一个免费平台的 Key 加进来，就能让每日材料由大模型实时生成。
                </div>
              ) : null}

              {keys.map((key, index) => {
                const isEnv = key.source === 'env';
                const busy = busyKey === key.id;
                return (
                  <div className={`key-row${key.enabled ? '' : ' is-off'}`} key={key.id}>
                    <div className="key-order">{index + 1}</div>
                    <div className="key-main">
                      <div className="key-title">
                        <span className="key-label">{key.label}</span>
                        <span className="key-provider">{key.providerName}</span>
                        <span className={`key-status is-${key.status}`}>
                          {STATUS_TEXT[key.status]}
                          {key.status !== 'ready' && key.status !== 'unset' && key.cooldownUntil
                            ? ` · ${cooldownText(key, now)}`
                            : ''}
                        </span>
                        {isEnv ? <span className="key-tag">环境变量 · 只读</span> : null}
                        {!key.persist && !isEnv ? <span className="key-tag">不落盘</span> : null}
                        {!key.enabled ? <span className="key-tag">已停用</span> : null}
                        {key.packStopped ? <span className="key-tag">包已过期 · 停止调度</span> : null}
                      </div>

                      <div className="key-meta">
                        <code>{key.model}</code>
                        <span className="key-mask">{key.maskedKey || '未填写 Key'}</span>
                        <span>{hostOf(key.baseUrl)}</span>
                        {key.successCount > 0 ? <span>成功 {key.successCount}</span> : null}
                        {key.failCount > 0 ? <span>失败 {key.failCount}</span> : null}
                      </div>

                      {key.lastError && key.status !== 'ready' ? <div className="key-error">{key.lastError}</div> : null}

                      {editingId === key.id ? (
                        <div className="key-edit">
                          <Field
                            type="password"
                            autoComplete="new-password"
                            spellCheck={false}
                            placeholder="粘贴新的 Key（不会显示出来）"
                            value={editKeyValue}
                            onChange={setEditKeyValue}
                            block
                          />
                          <button className="btn btn-sm btn-primary" onClick={() => replaceKey(key)} disabled={busy}>
                            保存
                          </button>
                          <button
                            className="btn btn-sm btn-ghost"
                            onClick={() => {
                              setEditingId(null);
                              setEditKeyValue('');
                            }}
                          >
                            取消
                          </button>
                        </div>
                      ) : null}

                      <div className="key-actions">
                        {!isEnv ? (
                          <>
                            <button
                              className="btn btn-xs"
                              title="上移"
                              disabled={index === 0}
                              onClick={() => move(index, -1)}
                            >
                              ↑
                            </button>
                            <button
                              className="btn btn-xs"
                              title="下移"
                              disabled={index === keys.length - 1}
                              onClick={() => move(index, 1)}
                            >
                              ↓
                            </button>
                          </>
                        ) : null}
                        <button className="btn btn-xs" onClick={() => testKey(key)} disabled={busy}>
                          {busy ? '…' : '测试'}
                        </button>
                        {!isEnv ? (
                          <>
                            <button className="btn btn-xs" onClick={() => setEditingId(key.id)}>
                              换 Key
                            </button>
                            <button className="btn btn-xs" onClick={() => resetKey(key)}>
                              恢复
                            </button>
                            <button className="btn btn-xs" onClick={() => toggleKey(key)}>
                              {key.enabled ? '停用' : '启用'}
                            </button>
                            <button className="btn btn-xs btn-danger-ghost" onClick={() => removeKey(key)}>
                              删除
                            </button>
                          </>
                        ) : null}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {!adding ? (
              <button
                className="btn btn-block"
                style={{ marginTop: 12 }}
                onClick={() => {
                  setAdding(true);
                  setMessage(null);
                }}
              >
                + 添加一条线路
              </button>
            ) : (
              <div className="key-form">
                <div className="key-form-head">
                  <strong>新增线路</strong>
                  <button className="btn btn-xs btn-ghost" onClick={() => setAdding(false)}>
                    收起
                  </button>
                </div>

                <div className="provider-grid">
                  {providers.map((provider) => {
                    const hasFree = provider.models.some((item) => item.free);
                    return (
                      <button
                        key={provider.id}
                        className={`provider-card${providerId === provider.id ? ' active' : ''}`}
                        onClick={() => pickProvider(provider)}
                        title={provider.freeNote}
                      >
                        <span className="provider-name">{provider.name}</span>
                        <span className="provider-vendor">{provider.vendor}</span>
                        <span className={`provider-tag${hasFree ? ' is-free' : ''}`}>
                          {hasFree ? '免费档' : '自费'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {activeProvider ? (
                  <div className="provider-note">
                    <span>{activeProvider.freeNote}</span>
                    {activeProvider.applyUrl ? (
                      <a href={activeProvider.applyUrl} target="_blank" rel="noreferrer">
                        {activeProvider.applyLabel} ↗
                      </a>
                    ) : null}
                  </div>
                ) : (
                  <div className="provider-note">
                    <span>自建网关、one-api、Ollama 之类直接填下面的地址与模型名即可。</span>
                  </div>
                )}

                <Field
                  label="备注名"
                  placeholder="例如：智谱 主号 / 混元 备用"
                  value={keyLabel}
                  onChange={setKeyLabel}
                  hint="只用来区分，可以留空。"
                  block
                />

                <Field
                  label="Base URL"
                  placeholder="https://open.bigmodel.cn/api/paas/v4"
                  value={baseUrl}
                  onChange={setBaseUrl}
                  hint="末尾不要带 /chat/completions，系统会自动拼接。"
                  block
                />

                <div className="field">
                  <label>模型名</label>
                  <div className="model-row">
                    <Field
                      list="llm-model-options"
                      placeholder={activeProvider?.defaultModel || 'glm-4.7-flash'}
                      value={model}
                      onChange={setModel}
                      block
                    />
                    <button className="btn btn-sm" onClick={fetchModels} disabled={loadingModels}>
                      {loadingModels ? '拉取中…' : '拉取列表'}
                    </button>
                  </div>
                  <datalist id="llm-model-options">
                    {[...new Set([...remoteModels, ...modelOptions.map((item) => item.id)])].map((id) => (
                      <option key={id} value={id} />
                    ))}
                  </datalist>

                  {modelOptions.length > 0 ? (
                    <div className="model-chips">
                      {modelOptions.map((option) => (
                        <button
                          key={option.id}
                          className={`btn btn-sm${model === option.id ? ' btn-selected' : ''}`}
                          onClick={() => setModel(option.id)}
                          title={option.note}
                        >
                          {option.label}
                          {option.free ? <span className="model-free">免费</span> : null}
                        </button>
                      ))}
                    </div>
                  ) : null}

                  {remoteModels.length > 0 ? (
                    <Dropdown
                      block
                      value=""
                      placeholder={`服务端返回了 ${remoteModels.length} 个模型，点这里挑…`}
                      options={remoteModels.map((id) => ({ value: id, label: id }))}
                      onChange={(id) => {
                        if (id) setModel(id);
                      }}
                    />
                  ) : null}

                  <div className="hint">
                    {activeProvider?.keyHint ??
                      '模型名按平台文档填写；魔搭要用「模型 ID」，形如 Qwen/Qwen3-8B-Instruct。'}
                  </div>
                </div>

                <Field
                  label="API Key"
                  type="password"
                  autoComplete="new-password"
                  spellCheck={false}
                  placeholder="sk-..."
                  value={apiKey}
                  onChange={setApiKey}
                  block
                />
                <Switch
                  checked={!persist}
                  onChange={(checked) => setPersist(!checked)}
                  label="只存在内存，不写入磁盘"
                  hint="勾选后重启需要重填，适合临时借用别人的额度"
                />

                <div className="row">
                  <button className="btn btn-primary" onClick={add} disabled={saving}>
                    {saving ? '加密保存中…' : '加入号池'}
                  </button>
                  <button className="btn" onClick={testDraft} disabled={testing}>
                    {testing ? '测试中…' : '先测一下'}
                  </button>
                  <span className="hint">保存后立刻参与轮换，排在队尾。</span>
                </div>
              </div>
            )}
          </SectionCard>

          <SectionCard
            title="资源包 · 余量与到期"
            extra={<span className="hint">预计余量按本系统真实消耗估算，平台控制台为准 · 快过期的包优先消耗 · 到期后其模型线路停止调度（不走按量计费）</span>}
          >
            {packs.length === 0 ? (
              <div className="key-empty">
                还没有登记资源包。把平台送 / 买的 token 包录进来，就能看到预计余量与到期倒计时，并在到期前优先把它们用掉。
              </div>
            ) : (
              <div className="key-list">
                {packs.map((pack) => {
                  const busy = busyPack === pack.id;
                  const pct =
                    pack.initialTokens > 0
                      ? Math.max(0, Math.min(100, Math.round((pack.remainingTokens / pack.initialTokens) * 100)))
                      : 0;
                  return (
                    <div className={`key-row${pack.enabled ? '' : ' is-off'}`} key={pack.id}>
                      <div className="key-main">
                        <div className="key-title">
                          <span className="key-label">{pack.label}</span>
                          <code>{pack.model === '*' ? '所有基础模型' : pack.model}</code>
                          {pack.urgent ? <span className="key-tag">快到期 · 优先消耗</span> : null}
                          {pack.expired ? (
                            <span className="key-tag">{pack.model === '*' ? '已过期' : '已过期 · 该模型线路已停止调度'}</span>
                          ) : null}
                          {!pack.enabled ? <span className="key-tag">已停用</span> : null}
                        </div>

                        <div className="key-meta">
                          <span>
                            预计余量 <strong>{fmtInt(pack.remainingTokens)}</strong> / {fmtInt(pack.initialTokens)}
                          </span>
                          <span>已消耗约 {fmtInt(pack.usedTokens)}</span>
                          <span className={pack.expired || pack.daysLeft <= 3 ? 'key-error' : undefined}>
                            {pack.expiresAt.slice(0, 10)} 到期 · {pack.expired ? '已过期' : `剩 ${pack.daysLeft} 天`}
                          </span>
                        </div>

                        <div className="prepare-bar" style={{ maxWidth: 420, marginTop: 6 }}>
                          <span style={{ width: `${pct}%` }} />
                        </div>

                        {packEditId === pack.id ? (
                          <div className="key-edit" style={{ marginTop: 8 }}>
                            <Field
                              placeholder="填控制台里的当前余量（纯数字）"
                              value={packEditTokens}
                              onChange={setPackEditTokens}
                              block
                            />
                            <button className="btn btn-sm btn-primary" onClick={() => correctPack(pack)} disabled={busy}>
                              对齐
                            </button>
                            <button
                              className="btn btn-sm btn-ghost"
                              onClick={() => {
                                setPackEditId(null);
                                setPackEditTokens('');
                              }}
                            >
                              取消
                            </button>
                          </div>
                        ) : null}

                        <div className="key-actions" style={{ marginTop: 8 }}>
                          <button
                            className="btn btn-xs"
                            onClick={() => {
                              setPackEditId(pack.id);
                              setPackEditTokens(String(pack.remainingTokens));
                            }}
                          >
                            校正余量
                          </button>
                          <button className="btn btn-xs" onClick={() => togglePack(pack)} disabled={busy}>
                            {pack.enabled ? '停用' : '启用'}
                          </button>
                          <button className="btn btn-xs btn-danger-ghost" onClick={() => removePack(pack)} disabled={busy}>
                            删除
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {!packAdding ? (
              <button
                className="btn btn-block"
                style={{ marginTop: 12 }}
                onClick={() => {
                  setPackAdding(true);
                  setMessage(null);
                }}
              >
                + 登记一个资源包
              </button>
            ) : (
              <div className="key-form">
                <div className="key-form-head">
                  <strong>登记资源包</strong>
                  <button className="btn btn-xs btn-ghost" onClick={() => setPackAdding(false)}>
                    收起
                  </button>
                </div>

                <Field
                  label="包名"
                  placeholder="例如：新用户礼包 500 万"
                  value={packLabel}
                  onChange={setPackLabel}
                  block
                />
                <Field
                  label="适用模型"
                  placeholder="留空 = 所有按 token 计费的基础模型"
                  value={packModel === '*' ? '' : packModel}
                  onChange={(value) => setPackModel(value.trim() || '*')}
                  hint="填 glm-5.3-flash 这类模型名，只在该模型的线路上生效；留空表示全模型通用。"
                  block
                />
                <Field
                  label="总额（tokens）"
                  placeholder="5000000"
                  value={packTokens}
                  onChange={setPackTokens}
                  hint="从平台控制台抄当前余量即可，之后随时可校正。"
                  block
                />
                <Field
                  label="到期日期"
                  placeholder="2026-12-05"
                  value={packExpiry}
                  onChange={setPackExpiry}
                  hint="填日期即可，按当天最后一秒算。"
                  block
                />
                <div className="row">
                  <button className="btn btn-primary" onClick={addPackLine} disabled={busyPack === 'new'}>
                    {busyPack === 'new' ? '保存中…' : '入池'}
                  </button>
                  <span className="hint">入池后立即参与「快过期先消耗」调度。</span>
                </div>
              </div>
            )}
          </SectionCard>
        </div>
      ) : null}

      {visited.includes('voice') ? (
        <div
          className="settings-pane"
          id="settings-pane-voice"
          role="tabpanel"
          aria-labelledby="settings-tab-voice"
          hidden={activeTab !== 'voice'}
        >
          <SectionCard
            title="语音识别号池（录音转写）"
            extra={<span className="hint">从上到下依次尝试 · 失败自动切换</span>}
          >
            <p className="hint" style={{ marginTop: 0 }}>
              口语练习「录音与转写」会把录音上传到下面的服务，按目标语言（英 / 日 / 韩）识别成文本。
              需要 OpenAI 兼容的 <code>/audio/transcriptions</code> 接口；Key 只留在服务端并加密保存。
            </p>

            <div className="pool-bar">
              <span className={`chip ${asr?.summary.ready ? 'chip-ok' : 'chip-gold'}`}>
                {asr?.summary.ready ?? 0} 条可用
              </span>
              <span className="chip">共 {asr?.summary.total ?? 0} 条</span>
              {asr?.summary.cooling ? <span className="chip chip-gold">{asr.summary.cooling} 条冷却中</span> : null}
              <span className="hint">
                {asr?.summary.activeLabel
                  ? `当前优先：${asr.summary.activeLabel} · ${asr.summary.activeModel ?? ''}`
                  : '当前没有可用线路，录音转写会提示先配置'}
              </span>
            </div>

            {hasLocalLine ? (
              <div className="local-asr-card">
                <div className="local-asr-head">
                  <span className="local-asr-title">本地兜底服务</span>
                  {localAsr === null ? (
                    <span className="chip">读取中…</span>
                  ) : !localAsr.installed ? (
                    <span className="chip chip-gold">未安装</span>
                  ) : !localAsr.running ? (
                    <span className="chip chip-gold">未启动</span>
                  ) : localAsr.loading ? (
                    <span className="chip chip-gold">模型加载中</span>
                  ) : localAsr.loaded ? (
                    <span className="chip chip-ok">运行中 · 已驻留</span>
                  ) : (
                    <span className="chip chip-ok">运行中 · 待命</span>
                  )}
                  <span className="hint local-asr-hint">线上线路全部不可用时才会轮到它</span>
                  <div className="local-asr-actions">
                    {localAsr?.installed && !localAsr.running ? (
                      <button className="btn btn-xs" onClick={startLocal} disabled={localBusy}>
                        {localBusy ? '启动中…' : '启动服务'}
                      </button>
                    ) : null}
                    <button className="btn btn-xs" onClick={() => setLocalTick((tick) => tick + 1)} disabled={localBusy}>
                      刷新
                    </button>
                  </div>
                </div>

                {localAsr?.installed ? (
                  <div className="key-meta">
                    {localAsr.model ? <code>{localAsr.model}</code> : null}
                    <span>{!localAsr.device || localAsr.device === 'cpu' ? 'CPU 推理' : `${localAsr.device.toUpperCase()} 推理`}</span>
                    {localAsr.running ? (
                      localAsr.loaded ? (
                        <span>
                          模型驻留中
                          {localAsr.idleSec != null ? ` · 闲置 ${formatSpan(localAsr.idleSec)}` : ''}
                        </span>
                      ) : (
                        <span>模型未驻留 · 下次识别先加载（上次 {localAsr.loadMs ? formatElapsed(localAsr.loadMs) : '约 20-60 秒'}）</span>
                      )
                    ) : null}
                    {localAsr.last ? (
                      <>
                        <span>
                          上次识别 <strong>{formatElapsed(localAsr.last.elapsedMs)}</strong> ·{' '}
                          {formatAgo(localAsr.last.atMs, Date.now())}
                        </span>
                        <span>
                          {ASR_LANG_TEXT[localAsr.last.language] ?? localAsr.last.language} · {localAsr.last.chars} 字
                          {localAsr.last.coldStart ? ' · 含冷启动' : ''}
                        </span>
                      </>
                    ) : localAsr.running ? (
                      <span>还没有识别记录</span>
                    ) : null}
                    {localAsr.total > 0 ? (
                      <span>
                        累计 {localAsr.total} 次{localAsr.failed ? ` · 失败 ${localAsr.failed}` : ''}
                      </span>
                    ) : null}
                    {localAsr.running && localAsr.loaded && localAsr.idleUnloadSec ? (
                      <span>闲置满 {Math.round(localAsr.idleUnloadSec / 60)} 分钟自动释放内存</span>
                    ) : null}
                    {localAsr.running && localAsr.uptimeSec != null ? (
                      <span>已运行 {formatSpan(localAsr.uptimeSec)}</span>
                    ) : null}
                  </div>
                ) : null}

                {localAsr && !localAsr.installed ? (
                  <div className="key-error">
                    本机没找到运行环境或模型，执行 <code>npm run asr:setup</code> 装上后再回来看。
                  </div>
                ) : null}
                {localAsr?.error ? <div className="key-error">{localAsr.error}</div> : null}
                {localError ? <div className="key-error">{localError}</div> : null}
              </div>
            ) : null}

            <div className="key-list">
              {asrKeys.length === 0 ? (
                <div className="key-empty">
                  还没有识别线路。添加一个免费转录服务（如硅基流动 SenseVoiceSmall），录完音就能自动转写了。
                </div>
              ) : null}

              {asrKeys.map((key, index) => {
                const isEnv = key.source === 'env';
                const busy = asrBusyKey === key.id;
                return (
                  <div className={`key-row${key.enabled ? '' : ' is-off'}`} key={key.id}>
                    <div className="key-order">{index + 1}</div>
                    <div className="key-main">
                      <div className="key-title">
                        <span className="key-label">{key.label}</span>
                        <span className={`key-status is-${key.status}`}>
                          {STATUS_TEXT[key.status]}
                          {key.status !== 'ready' && key.status !== 'unset' && key.cooldownUntil
                            ? ` · ${cooldownText(key, now)}`
                            : ''}
                        </span>
                        {isEnv ? <span className="key-tag">环境变量 · 只读</span> : null}
                        {isLocalLine(key.baseUrl) ? <span className="key-tag">本地 · 兜底</span> : null}
                        {!key.persist && !isEnv ? <span className="key-tag">不落盘</span> : null}
                        {!key.enabled ? <span className="key-tag">已停用</span> : null}
                      </div>
                      <div className="key-meta">
                        <code>{key.model}</code>
                        <span className="key-mask">
                          {isLocalLine(key.baseUrl) ? '无需 Key' : key.maskedKey || '未填写 Key'}
                        </span>
                        <span>{hostOf(key.baseUrl)}</span>
                        {key.successCount > 0 ? <span>成功 {key.successCount}</span> : null}
                        {key.failCount > 0 ? <span>失败 {key.failCount}</span> : null}
                      </div>
                      {key.lastError && key.status !== 'ready' ? <div className="key-error">{key.lastError}</div> : null}

                      {asrEditingId === key.id ? (
                        <div className="key-edit">
                          <Field
                            type="password"
                            autoComplete="new-password"
                            spellCheck={false}
                            placeholder="粘贴新的 Key（不会显示出来）"
                            value={asrEditKey}
                            onChange={setAsrEditKey}
                            block
                          />
                          <button className="btn btn-sm btn-primary" onClick={() => replaceAsrKey(key)} disabled={busy}>
                            保存
                          </button>
                          <button className="btn btn-sm btn-ghost" onClick={() => { setAsrEditingId(null); setAsrEditKey(''); }}>
                            取消
                          </button>
                        </div>
                      ) : null}

                      <div className="key-actions">
                        {!isEnv ? (
                          <>
                            <button className="btn btn-xs" title="上移" disabled={index === 0} onClick={() => moveAsr(index, -1)}>↑</button>
                            <button className="btn btn-xs" title="下移" disabled={index === asrKeys.length - 1} onClick={() => moveAsr(index, 1)}>↓</button>
                          </>
                        ) : null}
                        <button className="btn btn-xs" onClick={() => testAsrLine(key)} disabled={busy}>
                          {busy ? '…' : '测试'}
                        </button>
                        {!isEnv ? (
                          <>
                            {!isLocalLine(key.baseUrl) ? (
                              <button className="btn btn-xs" onClick={() => setAsrEditingId(key.id)}>换 Key</button>
                            ) : null}
                            <button className="btn btn-xs" onClick={() => resetAsrLine(key)}>恢复</button>
                            <button className="btn btn-xs" onClick={() => toggleAsrLine(key)}>{key.enabled ? '停用' : '启用'}</button>
                            <button className="btn btn-xs btn-danger-ghost" onClick={() => removeAsrLine(key)}>删除</button>
                          </>
                        ) : null}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {asr?.suggestion ? (
              <p className="hint" style={{ color: 'var(--accent)', marginTop: 10 }}>
                推荐：{asr.suggestion.note}
                <br />
                Base URL：<code>{asr.suggestion.baseUrl}</code> · 模型：<code>{asr.suggestion.model}</code>
              </p>
            ) : null}

            {!asrAdding ? (
              <button className="btn btn-block" style={{ marginTop: 12 }} onClick={() => { setAsrAdding(true); setMessage(null); }}>
                + 添加一条识别线路
              </button>
            ) : (
              <div className="key-form">
                <div className="key-form-head">
                  <strong>新增识别线路</strong>
                  <button className="btn btn-xs btn-ghost" onClick={() => setAsrAdding(false)}>收起</button>
                </div>
                <Field
                  label="备注名"
                  placeholder="例如：硅基流动 SenseVoice 主号"
                  value={asrLabel}
                  onChange={setAsrLabel}
                  hint="只用来区分，可以留空。"
                  block
                />
                <Field
                  label="Base URL"
                  placeholder={asr?.suggestion?.baseUrl ?? 'https://api.siliconflow.cn/v1'}
                  value={asrBaseUrl}
                  onChange={setAsrBaseUrl}
                  hint="填到 /v1 为止，系统会自动拼接 /audio/transcriptions。"
                  block
                />
                <Field
                  label="模型"
                  placeholder={asr?.suggestion?.model ?? 'FunAudioLLM/SenseVoiceSmall'}
                  value={asrModel}
                  onChange={setAsrModel}
                  block
                />
                <Field
                  label="API Key"
                  type="password"
                  autoComplete="new-password"
                  spellCheck={false}
                  placeholder="sk-…"
                  value={asrKey}
                  onChange={setAsrKey}
                  block
                />
                <Switch
                  label="加密保存到本机（关闭则只在内存里，重启需重填）"
                  checked={asrPersist}
                  onChange={setAsrPersist}
                />
                <div className="row" style={{ gap: 8, marginTop: 10 }}>
                  <button className="btn btn-primary btn-sm" onClick={() => void addAsrLine()} disabled={savingAsr}>
                    {savingAsr ? '添加中…' : '添加到号池'}
                  </button>
                  <button
                    className="btn btn-sm"
                    disabled={savingAsr || !asrBaseUrl.trim() || !asrModel.trim() || !asrKey.trim()}
                    onClick={() => void (async () => {
                      setSavingAsr(true);
                      setMessage(null);
                      try {
                        const result = await api.testAsrDraft({
                          baseUrl: asrBaseUrl.trim(),
                          model: asrModel.trim() || asr?.suggestion?.model || 'whisper-1',
                          apiKey: asrKey.trim(),
                        });
                        setMessage({
                          tone: result.ok ? 'teal' : 'danger',
                          text: result.ok ? `连接成功，用时 ${result.latencyMs} ms。` : `连接失败：${result.message}`,
                          detail: result.snippet,
                        });
                      } catch (err) {
                        setMessage({ tone: 'danger', text: (err as Error).message });
                      } finally {
                        setSavingAsr(false);
                      }
                    })()}
                  >
                    测试连接
                  </button>
                </div>
              </div>
            )}
          </SectionCard>

          <VoiceStudio />
        </div>
      ) : null}

      {visited.includes('materials') ? (
        <div
          className="settings-pane is-paired"
          id="settings-pane-materials"
          role="tabpanel"
          aria-labelledby="settings-tab-materials"
          hidden={activeTab !== 'materials'}
        >
          <SectionCard title="我的教材" extra={<span className="hint">本地上传 · 只存在这台机器</span>}>
            <MaterialsCard language={language} />
          </SectionCard>
          <SectionCard
            title="真题导入"
            extra={<span className="hint">导入你自己的原卷 · 解析后进「升级自测」</span>}
          >
            <ExamImportCard language={language} />
          </SectionCard>
        </div>
      ) : null}

      {visited.includes('profile') ? (
        <div
          className="settings-pane is-paired"
          id="settings-pane-profile"
          role="tabpanel"
          aria-labelledby="settings-tab-profile"
          hidden={activeTab !== 'profile'}
        >
          <SectionCard title="个人信息">
            <Field
              label="称呼"
              value={displayName}
              onChange={setDisplayName}
              placeholder="怎么称呼你"
              block
            />
            <button className="btn" onClick={saveProfile} disabled={saving}>
              保存
            </button>
          </SectionCard>
          <SectionCard title="当前计划">
            {plan ? (
              <>
                <div className="row" style={{ justifyContent: 'space-between', padding: '5px 0' }}>
                  <span className="small muted">考试</span>
                  <span className="small">{plan.examName}</span>
                </div>
                <div className="row" style={{ justifyContent: 'space-between', padding: '5px 0' }}>
                  <span className="small muted">目标</span>
                  <span className="small">{plan.targetLabel}</span>
                </div>
                <div className="row" style={{ justifyContent: 'space-between', padding: '5px 0' }}>
                  <span className="small muted">周期</span>
                  <span className="small">
                    {plan.startDate} → {plan.examDate}
                  </span>
                </div>
                <div className="row" style={{ justifyContent: 'space-between', padding: '5px 0' }}>
                  <span className="small muted">每日时长</span>
                  <span className="small">{plan.dailyMinutes} 分钟</span>
                </div>
                <hr className="divider" />
                <button className="btn btn-block" onClick={() => navigate('/setup')}>
                  修改目标 / 重新生成计划
                </button>
                <button className="btn btn-block btn-ghost" style={{ marginTop: 8 }} onClick={archive}>
                  归档当前计划
                </button>
              </>
            ) : (
              <button className="btn btn-primary btn-block" onClick={() => navigate('/setup')}>
                去创建计划
              </button>
            )}
          </SectionCard>
        </div>
      ) : null}

      {visited.includes('appearance') ? (
        <div
          className="settings-pane is-narrow"
          id="settings-pane-appearance"
          role="tabpanel"
          aria-labelledby="settings-tab-appearance"
          hidden={activeTab !== 'appearance'}
        >
          <SectionCard
            title="外观与语种"
            extra={<span className="hint">{autoTheme ? '按语种自动配色' : '自定义配色'}</span>}
          >
            <div className="field">
              <label>学习语种</label>
              <LanguageSwitch compact />
              <div className="hint">切换后会自动启用该语种的计划；没有计划则先引导你去定目标。</div>
            </div>

            <div className="field">
              <label>主题配色 · Apple 系统色</label>
              <div className="theme-dots" style={{ gap: 10 }}>
                {THEMES.map((item) => (
                  <button
                    key={item.id}
                    className={`theme-dot${theme === item.id ? ' active' : ''}`}
                    style={{ background: item.swatch, width: 24, height: 24 }}
                    onClick={() => setTheme(item.id)}
                    title={`${item.name}（${item.en}）· ${item.hint}`}
                    aria-label={item.name}
                  />
                ))}
              </div>
              <div className="hint">
                {currentTheme.name}（{currentTheme.en}）· {currentTheme.hint}
              </div>
            </div>

            <button className="btn btn-sm btn-ghost" onClick={resetTheme} disabled={autoTheme}>
              恢复按语种自动配色
            </button>
            <div className="hint" style={{ marginTop: 8 }}>
              当前语种：{language === 'ja' ? '日语（默认樱花粉）' : language === 'ko' ? '韩语（默认青瓷）' : '英语（默认海湾蓝）'}。手动选择只影响当前语种，切回另一种语言仍用它自己的配色。
            </div>
          </SectionCard>
        </div>
      ) : null}

      {visited.includes('memory') ? (
        <div
          className="settings-pane"
          id="settings-pane-memory"
          role="tabpanel"
          aria-labelledby="settings-tab-memory"
          hidden={activeTab !== 'memory'}
        >
          <SectionCard title="AI 记忆" extra={<span className="hint">看得见、删得掉，个性化才敢用</span>}>
            <MemoryPanel />
          </SectionCard>
          <SectionCard title="它是怎么运作的">
            <p className="small muted" style={{ lineHeight: 1.85 }}>
              每次会话结束会异步写一条情景摘要；蒸馏（每天至多一次）从情景里提炼稳定事实与教学策略，
              由确定性规则合并：新旧一致就上调置信度，冲突就以新替旧并把置信度重置回一半。
              删除的条目立刻生效；90 天没被命中的情景会自动归档。
            </p>
          </SectionCard>
        </div>
      ) : null}

      {visited.includes('privacy') ? (
        <div
          className="settings-pane is-paired"
          id="settings-pane-privacy"
          role="tabpanel"
          aria-labelledby="settings-tab-privacy"
          hidden={activeTab !== 'privacy'}
        >
          <SectionCard title="密钥与隐私" extra={<span className="hint">{llm.storage.algorithm}</span>}>
            <ul className="privacy-list">
              <li>
                Key 加密后才写盘：<strong>{llm.storage.algorithm}</strong>，{masterKeyHint}。
              </li>
              <li>界面永远拿不到明文：接口只返回 {llm.apiKeyMasked || '掩码'} 这类遮罩值。</li>
              <li>勾了「只存在内存」的线路不写磁盘，进程一停就没了。</li>
              <li>日志与报错会自动抹掉 sk-xxx、Bearer xxx 这类片段。</li>
              <li>把 .data 整个拷走也解不开 —— 没有主密钥就只有密文。</li>
              <li>数据目录 {llm.storage.dataDir} 权限 700，数据库文件 600。</li>
            </ul>
            <hr className="divider" />
            <p className="small muted" style={{ lineHeight: 1.8 }}>
              最彻底的做法：把 Key 写进 <code>.env</code> 的 <code>LLM_API_KEY</code>，界面里一条都不存；它会作为「环境变量」
              线路排在队尾，且不会出现在任何接口返回里。
              {llm.storage.envKeyActive ? ' 当前已检测到环境变量 Key。' : ''}
            </p>
          </SectionCard>
          <SectionCard title="关于数据">
            <p className="small muted" style={{ lineHeight: 1.85 }}>
              计划、每日材料、词汇与学习记录都保存在本机 <code>{llm.storage.dbFile}</code>（SQLite）。
              删除该文件即清空全部数据；备份也只需复制它。
            </p>
            <hr className="divider" />
            <p className="small muted" style={{ lineHeight: 1.85 }}>
              每日的「精读 / 朗读」材料来源有两种：号池里任一条线路可用时按当日主题与考纲实时生成；全部不可用时使用内置考纲题库（内容固定，但流程完整）。
            </p>
          </SectionCard>
        </div>
      ) : null}
    </div>
  );
}
