import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Linkedin,
  Github,
  Instagram,
  ArrowUpRight,
  Send,
  ImagePlus,
  X,
  CheckCircle2,
} from 'lucide-react';
import { useLocale } from '../context/LocaleContext';

const CHANNELS = [
  {
    name: 'Email',
    handle: 'ashikanurshafana@gmail.com',
    href: 'mailto:ashikanurshafana@gmail.com',
    icon: <Mail className="w-4 h-4" />,
  },
  {
    name: 'LinkedIn',
    handle: 'linkedin.com/in/ashika-nur-shafana-ab0837385',
    href: 'https://www.linkedin.com/in/ashika-nur-shafana-ab0837385',
    icon: <Linkedin className="w-4 h-4" />,
  },
  {
    name: 'GitHub',
    handle: 'github.com/ashikanurshafana-art',
    href: 'https://github.com/ashikanurshafana-art',
    icon: <Github className="w-4 h-4" />,
  },
  {
    name: 'Instagram',
    handle: '@aiiwaay',
    href: 'https://www.instagram.com/aiiwaay',
    icon: <Instagram className="w-4 h-4" />,
  },
];

interface GuestbookComment {
  id: string;
  name: string;
  message: string;
  photo?: string;
  createdAt: string;
}

const STORAGE_KEY = 'ashika_portfolio_comments_v1';
const SUPABASE_URL = 'https://vacgsrpkjhrwzhgpdqaw.supabase.co';
const SUPABASE_KEY = 'sb_publishable_GAv-c5E45qz9swW0hgfRJQ_bmuz3HPW';

export const ContactSection: React.FC = () => {
  const { lang } = useLocale();

  // Contact Form State
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSent, setContactSent] = useState(false);

  // Guestbook Comment State
  const [comments, setComments] = useState<GuestbookComment[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [guestName, setGuestName] = useState('');
  const [guestMsg, setGuestMsg] = useState('');
  const [guestPhoto, setGuestPhoto] = useState<string | undefined>(undefined);
  const [guestError, setGuestError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/comments?select=id,name,message,photo,created_at&order=created_at.desc`,
          {
            headers: {
              apikey: SUPABASE_KEY,
              Authorization: `Bearer ${SUPABASE_KEY}`,
            },
          }
        );
        if (res.ok) {
          const rows = await res.json();
          if (Array.isArray(rows)) {
            setComments(
              rows.map((r: any) => ({
                id: String(r.id),
                name: r.name,
                message: r.message,
                photo: r.photo || undefined,
                createdAt: new Date(r.created_at).toLocaleDateString(
                  lang === 'id' ? 'id-ID' : 'en-US',
                  { day: 'numeric', month: 'short', year: 'numeric' }
                ),
              }))
            );
          }
        }
      } catch {
        // Fallback to localStorage if offline
      }
    };
    fetchComments();
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
    } catch {
      // Ignore storage quota errors
    }
  }, [comments]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMsg.trim()) {
      setContactError(
        lang === 'id' ? 'Mohon lengkapi semua kolom.' : 'Please fill in all fields.'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
      setContactError(
        lang === 'id' ? 'Format email tidak valid.' : 'Invalid email address.'
      );
      return;
    }
    setContactError('');
    setContactSent(true);
    setContactName('');
    setContactEmail('');
    setContactMsg('');
    window.setTimeout(() => setContactSent(false), 4000);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setGuestError(
        lang === 'id' ? 'Ukuran foto maksimal 5MB.' : 'Maximum photo size is 5MB.'
      );
      return;
    }
    setGuestError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setGuestPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestMsg.trim()) {
      setGuestError(
        lang === 'id' ? 'Nama dan komentar wajib diisi.' : 'Name and comment are required.'
      );
      return;
    }
    setGuestError('');

    const payload = {
      name: guestName.trim(),
      message: guestMsg.trim(),
      photo: guestPhoto || null,
    };

    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          Prefer: 'return=representation',
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const [saved] = await res.json();
        const newComment: GuestbookComment = {
          id: String(saved.id),
          name: saved.name,
          message: saved.message,
          photo: saved.photo || undefined,
          createdAt: new Date(saved.created_at).toLocaleDateString(
            lang === 'id' ? 'id-ID' : 'en-US',
            { day: 'numeric', month: 'short', year: 'numeric' }
          ),
        };
        setComments((prev) => [newComment, ...prev]);
      } else {
        throw new Error('Failed to save');
      }
    } catch {
      const fallbackComment: GuestbookComment = {
        id: `${Date.now()}`,
        name: payload.name,
        message: payload.message,
        photo: payload.photo || undefined,
        createdAt: new Date().toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
      };
      setComments((prev) => [fallbackComment, ...prev]);
    }

    setGuestName('');
    setGuestMsg('');
    setGuestPhoto(undefined);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <section id="connect" className="relative z-10 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6 space-y-24">
        {/* ==================== 1. EDITORIAL CONTACT EXPERIENCE ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Left: Editorial Intro & Minimal Social Links */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="font-mono text-xs tracking-[0.16em] text-[#3B82F6] font-medium">
                {lang === 'id' ? 'HUBUNGI SAYA' : 'CONTACT'}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#10203A] dark:text-[#F1F5F9] mt-2">
                {lang === 'id' ? 'Mari Terhubung.' : "Let's Connect."}
              </h2>
              <p className="text-sm sm:text-base text-[#526480] dark:text-[#94A3B8] mt-3 leading-relaxed">
                {lang === 'id'
                  ? 'Ada hal yang ingin didiskusikan atau peluang kolaborasi? Kirim pesan langsung melalui formulir atau kanal di bawah.'
                  : 'Have something to discuss or a collaboration opportunity? Send a direct message or reach out through the channels below.'}
              </p>
            </div>

            <div className="divide-y divide-[#E5ECF6] dark:divide-[#1E293B] border-t border-b border-[#E5ECF6] dark:border-[#1E293B]">
              {CHANNELS.map((ch) => (
                <a
                  key={ch.name}
                  href={ch.href}
                  target={ch.name === 'Email' ? undefined : '_blank'}
                  rel={ch.name === 'Email' ? undefined : 'noreferrer'}
                  className="group flex items-center justify-between py-3.5 hover:px-2 transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-[#3B82F6] shrink-0">{ch.icon}</span>
                    <span className="text-xs font-mono text-[#526480] dark:text-[#94A3B8] w-20 shrink-0">
                      {ch.name}
                    </span>
                    <span className="text-sm font-medium text-[#10203A] dark:text-[#F1F5F9] group-hover:text-[#3B82F6] truncate transition-colors">
                      {ch.handle}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#526480] group-hover:text-[#3B82F6] shrink-0 transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Clean Frosted Editorial Contact Form */}
          <form
            onSubmit={handleContactSubmit}
            className="lg:col-span-7 rounded-2xl border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF]/80 dark:bg-[#111827]/80 backdrop-blur-md p-6 sm:p-8 shadow-sm space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#526480] dark:text-[#94A3B8] mb-2">
                  {lang === 'id' ? 'Nama' : 'Name'}
                </label>
                <input
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder={lang === 'id' ? 'Nama Anda' : 'Your name'}
                  className="w-full bg-transparent border-b border-[#CBD8EB] dark:border-[#334155] focus:border-[#3B82F6] py-2.5 text-sm text-[#10203A] dark:text-[#F1F5F9] placeholder:text-[#94A3B8] outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#526480] dark:text-[#94A3B8] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder={lang === 'id' ? 'email@contoh.com' : 'email@example.com'}
                  className="w-full bg-transparent border-b border-[#CBD8EB] dark:border-[#334155] focus:border-[#3B82F6] py-2.5 text-sm text-[#10203A] dark:text-[#F1F5F9] placeholder:text-[#94A3B8] outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#526480] dark:text-[#94A3B8] mb-2">
                {lang === 'id' ? 'Pesan' : 'Message'}
              </label>
              <textarea
                rows={4}
                value={contactMsg}
                onChange={(e) => setContactMsg(e.target.value)}
                placeholder={lang === 'id' ? 'Tulis pesan Anda...' : 'Write your message...'}
                className="w-full bg-transparent border-b border-[#CBD8EB] dark:border-[#334155] focus:border-[#3B82F6] py-2.5 text-sm text-[#10203A] dark:text-[#F1F5F9] placeholder:text-[#94A3B8] outline-none resize-none transition-colors"
              />
            </div>

            {contactError && <p className="text-xs text-red-500">{contactError}</p>}
            {contactSent && (
              <p className="inline-flex items-center gap-1.5 text-xs text-[#3B82F6] font-medium">
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {lang === 'id'
                    ? 'Pesan Anda telah diterima. Terima kasih!'
                    : 'Your message has been received. Thank you!'}
                </span>
              </p>
            )}

            <div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#3B82F6] hover:bg-[#2563EB] text-[#FFFFFF] text-sm font-medium px-6 py-2.5 rounded-lg transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{lang === 'id' ? 'Kirim Pesan' : 'Send Message'}</span>
              </button>
            </div>
          </form>
        </motion.div>

        {/* ==================== 2. GUESTBOOK / TULIS KOMENTAR ==================== */}
        <div className="pt-16 border-t border-[#E5ECF6] dark:border-[#1E293B] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Compact Guestbook Form */}
          <form
            onSubmit={handleCommentSubmit}
            className="lg:col-span-5 rounded-2xl border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF]/90 dark:bg-[#111827]/90 p-6 space-y-4"
          >
            <div>
              <span className="font-mono text-[11px] tracking-[0.16em] text-[#3B82F6] font-medium">
                GUESTBOOK
              </span>
              <h3 className="font-display text-xl font-bold text-[#10203A] dark:text-[#F1F5F9] mt-1">
                {lang === 'id' ? 'Tulis Komentar' : 'Leave a Comment'}
              </h3>
            </div>

            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder={lang === 'id' ? 'Nama kamu' : 'Your name'}
              className="w-full rounded-lg border border-[#E5ECF6] dark:border-[#1E293B] bg-[#F4F7FB] dark:bg-[#0B1120] px-3.5 py-2 text-sm text-[#10203A] dark:text-[#F1F5F9] placeholder:text-[#94A3B8] focus:border-[#3B82F6] outline-none"
            />

            <textarea
              rows={3}
              value={guestMsg}
              onChange={(e) => setGuestMsg(e.target.value)}
              placeholder={lang === 'id' ? 'Tulis komentar atau kesan...' : 'Write a comment...'}
              className="w-full rounded-lg border border-[#E5ECF6] dark:border-[#1E293B] bg-[#F4F7FB] dark:bg-[#0B1120] px-3.5 py-2 text-sm text-[#10203A] dark:text-[#F1F5F9] placeholder:text-[#94A3B8] focus:border-[#3B82F6] outline-none resize-none"
            />

            <div className="flex items-center justify-between gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 text-xs text-[#526480] dark:text-[#94A3B8] hover:text-[#3B82F6] border border-[#E5ECF6] dark:border-[#1E293B] px-3 py-1.5 rounded-lg transition-colors"
              >
                <ImagePlus className="w-3.5 h-3.5" />
                <span>{lang === 'id' ? 'Foto Profil (Opsional · Maks 5MB)' : 'Photo (Optional · Max 5MB)'}</span>
              </button>

              {guestPhoto && (
                <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[#3B82F6]">
                  <img src={guestPhoto} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setGuestPhoto(undefined)}
                    className="absolute inset-0 bg-[#0B1120]/60 text-white flex items-center justify-center opacity-0 hover:opacity-100"
                    aria-label="Remove photo"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>

            {guestError && <p className="text-xs text-red-500">{guestError}</p>}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#10203A] dark:bg-[#3B82F6] hover:bg-[#3B82F6] dark:hover:bg-[#2563EB] text-[#FFFFFF] text-sm font-medium py-2.5 rounded-lg transition-colors"
            >
              <span>{lang === 'id' ? 'Kirim Komentar' : 'Post Comment'}</span>
            </button>
          </form>

          {/* Right: Clean Comment Feed */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E5ECF6] dark:border-[#1E293B] pb-3">
              <h4 className="font-display text-base font-semibold text-[#10203A] dark:text-[#F1F5F9]">
                {lang === 'id' ? 'Komentar' : 'Comments'} ({comments.length})
              </h4>
            </div>

            {comments.length === 0 ? (
              <p className="text-sm text-[#526480] dark:text-[#94A3B8] py-8">
                {lang === 'id'
                  ? 'Belum ada komentar. Jadilah yang pertama menulis pesan.'
                  : 'No comments yet. Be the first to leave a note.'}
              </p>
            ) : (
              <div className="divide-y divide-[#E5ECF6] dark:divide-[#1E293B] max-h-80 overflow-y-auto pr-2">
                <AnimatePresence initial={false}>
                  {comments.map((c) => (
                    <motion.div
                      key={c.id}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="py-4 flex items-start gap-3.5"
                    >
                      {c.photo ? (
                        <img
                          src={c.photo}
                          alt={c.name}
                          className="w-9 h-9 rounded-full object-cover border border-[#DCE6F5] dark:border-[#1E293B] shrink-0"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-[#EFF6FF] dark:bg-[#1E293B] border border-[#DBEAFE] dark:border-[#334155] flex items-center justify-center font-display text-xs font-semibold text-[#3B82F6] shrink-0">
                          {c.name.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-[#10203A] dark:text-[#F1F5F9]">
                            {c.name}
                          </p>
                          <span className="font-mono text-[10px] text-[#526480] dark:text-[#94A3B8]">
                            {c.createdAt}
                          </span>
                        </div>
                        <p className="text-sm text-[#526480] dark:text-[#94A3B8] leading-relaxed">
                          {c.message}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
