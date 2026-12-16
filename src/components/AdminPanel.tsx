import { useEffect, useState, type FormEvent } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from 'firebase/auth';
import { ArrowLeft, Link2, Loader2, LogOut, Trash2 } from 'lucide-react';
import { auth } from '@/lib/firebase';
import { addVideo, deleteVideo, listVideos } from '@/lib/videoStore';
import { siteConfig } from '@/config';
import {
  fetchYouTubeTitle,
  parseVideoUrl,
  youtubeThumbnail,
  type VideoRow,
} from '@/lib/videos';

const inputCls =
  'w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-neutral-600 outline-none transition-colors focus:border-crimson/60';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch {
      setError('Wrong email or password.');
    }
    setBusy(false);
  };

  return (
    <form onSubmit={onSubmit} className="glass mx-auto mt-10 max-w-md space-y-4 p-8">
      <p className="section-label">ADMIN LOGIN</p>
      <input
        type="email"
        required
        autoComplete="email"
        placeholder="Admin email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={inputCls}
      />
      <input
        type="password"
        required
        autoComplete="current-password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className={inputCls}
      />
      {error && <p className="text-sm text-crimson">{error}</p>}
      <button type="submit" disabled={busy} className="btn-primary w-full">
        {busy ? <Loader2 size={16} className="animate-spin" /> : 'LOGIN'}
      </button>
    </form>
  );
}

function Dashboard({ user }: { user: User }) {
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [videos, setVideos] = useState<VideoRow[]>([]);

  const load = async () => {
    try {
      setVideos(await listVideos());
    } catch {
      setVideos([]);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const parsed = parseVideoUrl(url);

  const onAdd = async (e: FormEvent) => {
    e.preventDefault();
    setMsg(null);
    if (!parsed) {
      setMsg({ ok: false, text: 'Please paste a valid YouTube or Instagram link.' });
      return;
    }
    setBusy(true);
    let finalTitle = title.trim();
    let thumb = '';
    if (parsed.platform === 'youtube') {
      thumb = youtubeThumbnail(parsed.videoId);
      if (!finalTitle) finalTitle = await fetchYouTubeTitle(parsed.url);
    }
    try {
      const result = await addVideo({
        platform: parsed.platform,
        video_id: parsed.videoId,
        url: parsed.url,
        title: finalTitle,
        thumbnail_url: thumb,
      });
      if (result === 'duplicate') {
        setMsg({ ok: false, text: 'This video is already added.' });
      } else {
        setMsg({ ok: true, text: 'Video added! It is now live on the site.' });
        setUrl('');
        setTitle('');
        await load();
      }
    } catch {
      setMsg({ ok: false, text: 'Could not save. Are you logged in as admin?' });
    }
    setBusy(false);
  };

  const onDelete = async (id: string) => {
    if (!window.confirm('Delete this video from the site?')) return;
    try {
      await deleteVideo(id);
    } catch {
      setMsg({ ok: false, text: 'Could not delete. Are you logged in as admin?' });
    }
    await load();
  };

  const isAdmin = (user.email ?? '').toLowerCase() === siteConfig.adminEmail.toLowerCase();

  return (
    <div className="mt-10 space-y-8">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-neutral-400">
          Logged in as <span className="text-white">{user.email}</span>
        </p>
        <button
          type="button"
          onClick={() => void signOut(auth)}
          className="btn-ghost !px-5 !py-2 !text-[11px]"
        >
          <LogOut size={14} /> LOGOUT
        </button>
      </div>

      {!isAdmin ? (
        <p className="glass p-6 text-crimson">This account is not the admin account.</p>
      ) : (
        <>
          <form onSubmit={onAdd} className="glass space-y-4 p-6 sm:p-8">
            <p className="section-label">ADD LATEST VIDEO</p>
            <div className="relative">
              <Link2 size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
              <input
                type="url"
                required
                placeholder="Paste YouTube or Instagram link"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className={`${inputCls} pl-11`}
              />
            </div>
            {url && (
              <p className="text-xs text-neutral-500">
                {parsed
                  ? `Detected: ${parsed.platform === 'youtube' ? 'YouTube' : 'Instagram'}`
                  : 'Link not recognised'}
              </p>
            )}
            {parsed?.platform === 'youtube' && (
              <img
                src={youtubeThumbnail(parsed.videoId)}
                alt="Thumbnail preview"
                className="aspect-video w-full max-w-xs rounded-xl border border-white/10 object-cover"
              />
            )}
            <input
              type="text"
              placeholder={
                parsed?.platform === 'instagram'
                  ? 'Title (optional — shown above the Instagram post)'
                  : 'Title (optional — YouTube title is fetched automatically)'
              }
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputCls}
            />
            {msg && <p className={`text-sm ${msg.ok ? 'text-emerald-400' : 'text-crimson'}`}>{msg.text}</p>}
            <button type="submit" disabled={busy} className="btn-primary">
              {busy ? <Loader2 size={16} className="animate-spin" /> : 'UPLOAD'}
            </button>
          </form>

          <div className="space-y-3">
            <p className="section-label">LIVE VIDEOS ({videos.length})</p>
            {videos.map((v) => (
              <div key={v.id} className="glass flex items-center gap-4 p-3">
                {v.thumbnail_url ? (
                  <img src={v.thumbnail_url} alt="" className="h-14 w-24 shrink-0 rounded-lg object-cover" />
                ) : (
                  <span className="grid h-14 w-24 shrink-0 place-items-center rounded-lg bg-white/5 text-[10px] tracking-widest text-neutral-500">
                    INSTAGRAM
                  </span>
                )}
                <p className="min-w-0 flex-1 truncate text-sm text-white">{v.title || v.url}</p>
                <button
                  type="button"
                  onClick={() => onDelete(v.id)}
                  aria-label="Delete video"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-neutral-400 hover:border-crimson/60 hover:text-crimson"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function AdminPanel() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Fires once with the restored session (or null), then on every login/logout.
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setReady(true);
    });
  }, []);

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-6 py-24">
      <a href="#home" className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-crimson">
        <ArrowLeft size={16} /> Back to site
      </a>
      <h1 className="mt-6 font-display text-4xl font-bold text-white">ADMIN PANEL</h1>
      {!ready ? null : user ? <Dashboard user={user} /> : <Login />}
    </div>
  );
}
