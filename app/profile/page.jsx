'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Calendar,
  GraduationCap,
  ShieldCheck,
  Camera,
  Trash2,
  LogOut,
  KeyRound,
  Pencil,
  Save,
  X,
  Moon,
  Repeat,
  Target,
  Clock,
  CheckCircle,
  Flame,
  BookOpen,
  Brain,
  Stethoscope,
  Bookmark,
  TrendingUp,
  Award,
  AlertTriangle,
  Loader2,
  Check,
  Move
} from 'lucide-react';
import Navbar from '@/app/components/Navbar';
import { supabase } from "@/lib/supabase/client";
import { signOut } from '@/app/services/authService';
import { useAuth } from '@/app/hooks/useAuth';

// ─── Real-Time Retro Tone Synthesizer ─────────────────────────────────────────
const playSynthTone = (type) => {
  try {
    const isMuted = typeof window !== 'undefined' && window.medicleMuted;
    const globalVol = typeof window !== 'undefined' && typeof window.medicleVolume === 'number' ? window.medicleVolume : 0.5;
    const activeVolume = isMuted ? 0 : globalVol;
    if (activeVolume === 0) return;

    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    if (type === 'select') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(350, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(700, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.08 * activeVolume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } else if (type === 'success') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.16); // G5
      gain.gain.setValueAtTime(0.08 * activeVolume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } else if (type === 'hover') {
      // Extremely soft, cute high-pitched bubble pop sound
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1100, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1600, ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.012 * activeVolume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    }
  } catch (e) {}
};

// ─── Tiny toast helper ──────────────────────────────────────────────────────
const useToast = () => {
  const [toast, setToast] = useState(null);
  const show = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);
  return { toast, show };
};

/* ─────────────────────────────────────────────
  Profile - Haikyuu Character Selector Redesign
 ───────────────────────────────────────────── */
const Profile = () => {
  const router = useRouter();
  const fileInputRef = useRef(null);
  const [pageLoaded, setPageLoaded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const { toast, show: showToast } = useToast();

  const { user, loading, refreshProfile } = useAuth();

  // ── Character selector state ───────────────────────────────────────────────
  const [activeCard, setActiveCard] = useState('summary'); // 'summary' | 'achievements' | 'timeline' | 'preferences'
  const [isAvatarHovered, setIsAvatarHovered] = useState(false);

  // ── Interactive Cropping States (Circular modal) ───────────────────────────
  const [cropZoom, setCropZoom] = useState(1);
  const [cropPan, setCropPan] = useState({ x: 0, y: 0 });
  const [isDraggingCrop, setIsDraggingCrop] = useState(false);
  const dragStartRef = useRef({ clientX: 0, clientY: 0, x: 0, y: 0 });

  // ── Auth & profile state ───────────────────────────────────────────────────
  const [form, setForm] = useState({
    fullName: '',
    username: '',
    bio: '',
    avatarUrl: null,
    educationStatus: '',
  });

  const [draft, setDraft] = useState(form);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [pendingFile, setPendingFile] = useState(null);
  const [cropFileSrc, setCropFileSrc] = useState(null);

  // ── Validation State ──────────────────────────────────────────────
  const [usernameStatus, setUsernameStatus] = useState('idle'); // 'idle' | 'checking' | 'available' | 'taken' | 'invalid'
  const [usernameReason, setUsernameReason] = useState(null);
  const [validationErrors, setValidationErrors] = useState({}); // Stores inline validation errors
  const checkReqId = useRef(0);

  // ── Statistics & Dynamic Data State ────────────────────────────────────────
  const [statsData, setStatsData] = useState({
    streak: 0,
    terminologies: 0,
    flashcards: 0,
    cases: 0,
    bookmarks: 0,
    hours: 0,
    progress: 0,
    achievements: 0,
  });
  
  const [activityData, setActivityData] = useState([]);
  const [achievementsData, setAchievementsData] = useState([]);

  // Clinician role based on level / completed syllabus tasks
  const clinicianRole = form.educationStatus ? form.educationStatus.toUpperCase() : 'STUDENT';

  // ── Page mount ────────────────────────────────────────────────────────────
  useEffect(() => {
    requestAnimationFrame(() => setPageLoaded(true));
  }, []);

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace('/login');
      return;
    }
    loadProfile();
  }, [user, loading, router]);

  // ── Load authenticated user + profile row ─────────────────────────────────
  const loadProfile = useCallback(async () => {
    setLoadingProfile(true);
    try {
      const { data: profile, error: profileErr } = await supabase
        .from('profiles')
        .select('full_name, username, bio, avatar_url, education_status')
        .eq('id', user.id)
        .single();
      
      if (profileErr && profileErr.code !== 'PGRST116') {
        console.error('Error loading profile:', profileErr);
      }

      const loaded = {
        fullName:        profile?.full_name        ?? '',
        username:        profile?.username         ?? '',
        bio:             profile?.bio              ?? '',
        avatarUrl:       profile?.avatar_url       ?? null,
        educationStatus: profile?.education_status ?? '',
      };
      setForm(loaded);
      setDraft(loaded);

      // Fetch dynamic stats safely
      fetchDynamicStats(user.id);
    } finally {
      setLoadingProfile(false);
    }
  }, [user]);

  const fetchDynamicStats = async (userId) => {
    let bookmarksCount = 0;
    let flashcardsCount = 0;
    let achievements = [];
    let activity = [];

    try {
      const { count, error } = await supabase.from('bookmarks').select('*', { count: 'exact', head: true }).eq('user_id', userId);
      if (!error && count) bookmarksCount = count;
    } catch (err) {
      console.warn('Bookmarks fetch failed:', err);
    }

    try {
      const { count, error } = await supabase.from('flashcard_progress').select('*', { count: 'exact', head: true }).eq('user_id', userId);
      if (!error && count) flashcardsCount = count;
    } catch (err) {
      console.warn('Flashcard progress fetch failed:', err);
    }

    try {
      const { data, error } = await supabase.from('achievements').select('*').eq('user_id', userId);
      if (!error && data) achievements = data;
    } catch (err) {
      console.warn('Achievements fetch failed:', err);
    }

    try {
      const { data, error } = await supabase.from('progress').select('*').eq('user_id', userId).order('updated_at', { ascending: false }).limit(5);
      if (!error && data) activity = data;
    } catch (err) {
      console.warn('Activity fetch failed:', err);
    }

    setStatsData(prev => ({
      ...prev,
      bookmarks: bookmarksCount || 0,
      flashcards: flashcardsCount || 0,
      achievements: achievements?.length || 0
    }));

    setAchievementsData(achievements || []);
    setActivityData(activity || []);
  };

  // ── Live Username Validation ───────────────────────────────────────────────
  const validateFormat = (val) => {
    if (!val) return { valid: false, reason: 'Username is required' };
    if (val.length < 4) return { valid: false, reason: 'Minimum 4 characters' };
    if (val.length > 20) return { valid: false, reason: 'Maximum 20 characters' };
    if (/\s/.test(val)) return { valid: false, reason: 'No spaces allowed' };
    if (/[^a-zA-Z0-9_]/.test(val)) return { valid: false, reason: 'Only letters, numbers, and underscores' };
    return { valid: true };
  };

  useEffect(() => {
    if (!isEditing) {
      setUsernameStatus('idle');
      setUsernameReason(null);
      return;
    }

    const val = draft.username;
    if (val === form.username && val !== '') {
      setUsernameStatus('available');
      setUsernameReason(null);
      return;
    }

    const format = validateFormat(val);
    if (!format.valid) {
      setUsernameStatus('invalid');
      setUsernameReason(format.reason);
      return;
    }

    setUsernameStatus('checking');
    setUsernameReason(null);
    const reqId = ++checkReqId.current;

    const debounceId = setTimeout(async () => {
      if (checkReqId.current !== reqId) return;

      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('id')
          .eq('username', val)
          .neq('id', user.id)
          .limit(1);

        if (checkReqId.current !== reqId) return;

        if (error) throw error;
        if (data && data.length > 0) {
          setUsernameStatus('taken');
          setUsernameReason('Username is already taken');
        } else {
          setUsernameStatus('available');
        }
      } catch (err) {
        if (checkReqId.current !== reqId) return;
        setUsernameStatus('idle');
      }
    }, 400);

    return () => clearTimeout(debounceId);
  }, [draft.username, isEditing, form.username, user]);

  // ── Avatar: Client-Side Compression & Cropping ────────────────────────────
  const handleAvatarFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type)) {
      showToast('Only JPG, PNG, and WebP images are allowed.', 'error');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setCropFileSrc(event.target.result);
      setCropZoom(1);
      setCropPan({ x: 0, y: 0 });
    };
    reader.readAsDataURL(file);
    e.target.value = ''; // Reset input
  };

  const processAndCropImage = async (imageSrc) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.src = imageSrc;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const size = 512;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');

        const scale = Math.max(size / img.width, size / img.height);
        const x = (size / scale - img.width) / 2;
        const y = (size / scale - img.height) / 2;

        ctx.drawImage(img, x, y, img.width, img.height, 0, 0, size, size);
        canvas.toBlob((blob) => {
          if (blob) {
            const optimizedFile = new File([blob], `avatar_${Date.now()}.webp`, { type: 'image/webp' });
            resolve(optimizedFile);
          } else {
            reject(new Error('Image processing failed'));
          }
        }, 'image/webp', 0.8);
      };
      img.onerror = reject;
    });
  };

  // Immediate upload and save function to prevent loss on page refresh
  const uploadAndSaveAvatar = async (file) => {
    setSaving(true);
    try {
      const filePath = `${user.id}/${file.name}`;
      const { data: oldObjects } = await supabase.storage.from('avatars').list(user.id);
      if (oldObjects?.length > 0) {
        const oldPaths = oldObjects.map((o) => `${user.id}/${o.name}`);
        await supabase.storage.from('avatars').remove(oldPaths);
      }

      const { error: uploadErr } = await supabase.storage.from('avatars').upload(filePath, file, {
        cacheControl: '3600', upsert: true, contentType: file.type,
      });

      if (uploadErr) throw uploadErr;
      const { data: urlData } = supabase.storage.from('avatars').getPublicUrl(filePath);
      const newAvatarUrl = urlData.publicUrl;

      const { error } = await supabase
        .from("profiles")
        .update({ avatar_url: newAvatarUrl, updated_at: new Date().toISOString() })
        .eq("id", user.id);

      if (error) throw error;

      setForm(prev => ({ ...prev, avatarUrl: newAvatarUrl }));
      setDraft(prev => ({ ...prev, avatarUrl: newAvatarUrl }));
      if (refreshProfile) refreshProfile();
      showToast('Profile photo updated successfully!');
      playSynthTone('success');
    } catch (err) {
      showToast(err.message || 'Failed to upload photo.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleApplyCrop = async () => {
    try {
      const optimizedFile = await processAndCropImage(cropFileSrc);
      setCropFileSrc(null);
      await uploadAndSaveAvatar(optimizedFile);
    } catch (err) {
      showToast('Failed to process image', 'error');
      setCropFileSrc(null);
    }
  };

  const handleRemovePhoto = async (e) => {
    e.stopPropagation();
    if (pendingFile) {
      setPendingFile(null);
      if (avatarPreview) URL.revokeObjectURL(avatarPreview);
      setAvatarPreview(null);
      return;
    }
    if (!form.avatarUrl || !user) return;
    setSaving(true);
    try {
      const { data: objects } = await supabase.storage.from('avatars').list(user.id);
      if (objects && objects.length > 0) {
        const paths = objects.map((o) => `${user.id}/${o.name}`);
        await supabase.storage.from('avatars').remove(paths);
      }
      await supabase.from('profiles').update({ avatar_url: null, updated_at: new Date().toISOString() }).eq('id', user.id);
      const updated = { ...form, avatarUrl: null };
      setForm(updated);
      setDraft(updated);
      if (refreshProfile) refreshProfile();
      showToast('Profile photo removed.');
    } catch (err) {
      showToast('Failed to remove photo.', 'error');
    } finally {
      setSaving(false);
    }
  };

  // ── Edit lifecycle ─────────────────────────────────────────────────────────
  const startEdit = () => {
    setDraft(form);
    setPendingFile(null);
    setAvatarPreview(null);
    setValidationErrors({});
    setIsEditing(true);
    setUsernameStatus('idle');
  };

  const cancelEdit = () => {
    setDraft(form);
    setPendingFile(null);
    if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    setAvatarPreview(null);
    setValidationErrors({});
    setIsEditing(false);
  };

  const isDirty = 
    draft.fullName !== form.fullName ||
    draft.username !== form.username ||
    draft.bio !== form.bio ||
    pendingFile !== null;

  const canSave = isDirty && !saving && (usernameStatus === 'available' || draft.username === form.username);

  // ── Save Changes ──────────────────────────────────────────────────────────
  const saveEdit = async () => {
    if (!user || !canSave) return;
    
    setValidationErrors({});
    const errors = {};
    
    if (!draft.fullName.trim()) {
      errors.fullName = 'Full name cannot be empty.';
    } else if (draft.fullName.length > 50) {
      errors.fullName = 'Maximum 50 characters allowed.';
    }

    if (draft.bio.length > 200) {
      errors.bio = 'Maximum 200 characters allowed.';
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    setSaving(true);
    try {
      const updates = {};
      if (draft.fullName !== form.fullName) updates.full_name = draft.fullName.trim();
      if (draft.username !== form.username) updates.username = draft.username.trim();
      if (draft.bio !== form.bio) updates.bio = draft.bio.trim();

      if (Object.keys(updates).length > 0) {
        updates.updated_at = new Date().toISOString();
        const { error } = await supabase
          .from("profiles")
          .update(updates)
          .eq("id", user.id);

        if (error) throw error;
      }

      const saved = { ...draft, fullName: draft.fullName.trim(), username: draft.username.trim() };
      setForm(saved);
      setDraft(saved);
      setIsEditing(false);
      if (refreshProfile) refreshProfile();
      showToast('Clinician registry updated!');
      playSynthTone('success');
    } catch (err) {
      if (err?.code === '23505' || err?.message?.toLowerCase().includes('unique')) {
        showToast('Username already taken.', 'error');
      } else {
        showToast(err.message ?? 'Failed to save profile.', 'error');
      }
    } finally {
      setSaving(false);
    }
  };

  // ── Live Preview Variables ──────────────────────────────────────────────────
  const currentAvatarSrc = avatarPreview ?? form.avatarUrl;
  const currentFullName = form.fullName || 'NO NAME';
  const currentUsername = form.username || 'unregistered';
  const currentBio = form.bio || 'no bio yet';
  const currentEducationStatus = form.educationStatus || 'student';
  
  const initials = (currentFullName !== 'NO NAME' ? currentFullName : 'U')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  // Achievements database
  const achievementsList = [
    { icon: '🏅', title: 'First Clinical Case', desc: 'Complete your first case study', id: 'first_case' },
    { icon: '⚡', title: '7-Day Streak', desc: 'Study 7 consecutive days', id: '7_streak' },
    { icon: '🎯', title: 'Audiology Scholar', desc: 'Master 100 concepts', id: 'scholar' },
    { icon: '🧠', title: 'Flashcard Master', desc: 'Review 500 flashcards', id: 'flash_master' },
    { icon: '🩺', title: 'Case Veteran', desc: 'Solve 50 clinical cases', id: 'case_vet' },
  ].map(base => ({
    ...base,
    earned: achievementsData.some(a => a.badge_id === base.id)
  }));

  if (loadingProfile) {
    return (
      <div style={{ background: '#090a0d', minHeight: '100vh', color: '#ffffff', fontFamily: '"Plus Jakarta Sans", sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
        <Loader2 size={32} color="#ff6f3c" style={{ animation: 'spin 1s linear infinite' }} />
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>Synchronizing Clinician Core Registry…</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ background: 'radial-gradient(circle at 65% 45%, rgba(255, 111, 60, 0.08) 0%, rgba(255, 111, 60, 0.015) 45%, transparent 75%), radial-gradient(circle at 15% 15%, #181b22 0%, #07080a 100%)', minHeight: '100vh', color: '#ffffff', fontFamily: '"Plus Jakarta Sans", sans-serif', overflowX: 'hidden', position: 'relative' }}>
      
      {/* ── Stylesheet Overlays matching Haikyuu reference ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Manrope:wght@300;400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        
        .haikyuu-grid { display: grid; grid-template-columns: 1.15fr 1fr; gap: 4rem; max-width: 1350px; margin: 0 auto; padding: calc(7.5rem + env(safe-area-inset-top)) max(1.5rem, env(safe-area-inset-left)) 3rem max(1.5rem, env(safe-area-inset-right)); align-items: start; }
        

        /* Font styles */
        .title-giant { font-size: clamp(3.2rem, 5.5vw, 5.2rem); font-weight: 900; letter-spacing: -0.04em; color: #ffffff; line-height: 0.95; font-family: 'Montserrat', 'Inter', sans-serif; text-transform: uppercase; }
        .text-orange { color: #ff6f3c !important; }
        .bg-orange { background-color: #ff6f3c !important; }
        .border-orange { border-color: #ff6f3c !important; }

        /* Stat Gauges horizontal bars */
        .stat-gauge-row { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
        .stat-gauge-label { width: 140px; font-size: 0.72rem; color: rgba(255,255,255,0.5); font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; }
        .stat-gauge-track { flex: 1; height: 5px; background: rgba(255,255,255,0.06); border-radius: 10px; overflow: hidden; position: relative; }
        .stat-gauge-fill { height: 100%; background: linear-gradient(90deg, #ff6f3c, #ff4c1c); transition: width 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .stat-gauge-value { width: 50px; text-align: right; font-size: 0.8rem; font-weight: 800; color: #ffffff; }

        /* Bottom Selection Cards */
        .bottom-cards-panel { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; max-width: 1350px; margin: 0 auto 5rem; padding: 0 max(1.5rem, env(safe-area-inset-left)) 0 max(1.5rem, env(safe-area-inset-right)); position: relative; zIndex: 1; }
        .haikyuu-select-card { background: #111317; border: 1.5px solid rgba(255,255,255,0.05); border-radius: 12px; padding: 1rem; display: flex; gap: 0.85rem; cursor: pointer; transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1); position: relative; overflow: hidden; }
        
        /* Bouncing Hover animations & glows */
        .haikyuu-select-card:hover { transform: translateY(-5px) scale(1.02); border-color: #ff6f3c; background: #15171c; box-shadow: 0 10px 25px rgba(255,111,60,0.15); }
        .haikyuu-select-card.active { border-color: #ff6f3c; background: #16181d; box-shadow: 0 8px 24px rgba(255,111,60,0.18); }
        
        .select-card-btn { background: #ff6f3c; color: #000000; border: none; font-size: 0.58rem; font-weight: 900; padding: 0.35rem 0.85rem; border-radius: 100px; cursor: pointer; text-transform: uppercase; letter-spacing: 0.05em; transition: all 0.25s ease; }
        .select-card-btn:hover { background: #ff8b60; transform: scale(1.05); box-shadow: 0 0 12px rgba(255,111,60,0.4); }

        /* Camera upload and delete button animations */
        .btn-haikyuu-camera { transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important; }
        .btn-haikyuu-camera:hover { transform: scale(1.18); background: #ff8b60 !important; box-shadow: 0 0 18px #ff6f3c !important; }

        .btn-haikyuu-delete { transition: all 0.3s ease !important; }
        .btn-haikyuu-delete:hover { transform: scale(1.15); background: #ff3333 !important; color: #ffffff !important; border-color: #ff3333 !important; box-shadow: 0 0 12px rgba(255,51,51,0.4) !important; }

        /* Username Pencil Icon animation */
        .btn-username-pencil { transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important; }
        .btn-username-pencil:hover { transform: scale(1.25); color: #ff8b60 !important; filter: drop-shadow(0 0 5px #ff6f3c); }

        /* Action Buttons */
        .btn-haikyuu-action { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.6rem 1.5rem; font-size: 0.72rem; font-weight: 800; color: #ffffff; background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 8px; cursor: pointer; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
        .btn-haikyuu-action:hover { transform: translateY(-2px); border-color: #ff6f3c; background: rgba(255, 111, 60, 0.05); box-shadow: 0 0 10px rgba(255, 111, 60, 0.2); }
        .btn-haikyuu-action:active { transform: translateY(0); }
        
        .btn-haikyuu-danger { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.6rem 1.5rem; font-size: 0.72rem; font-weight: 800; color: rgba(255,100,100,0.9); background: rgba(255, 50, 50, 0.02); border: 1px solid rgba(255, 50, 50, 0.1); border-radius: 8px; cursor: pointer; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
        .btn-haikyuu-danger:hover { transform: translateY(-2px); border-color: #ff4d4d; background: rgba(255, 77, 77, 0.05); box-shadow: 0 0 10px rgba(255, 77, 77, 0.2); }

        /* Edit Input fields */
        .input-glass { width: 100%; padding: 0.8rem 1rem; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; color: #ffffff; font-size: 0.85rem; transition: all 0.3s; outline: none; }
        .input-glass:focus { border-color: #ff6f3c; background: rgba(255,111,60,0.02); box-shadow: 0 0 8px rgba(255,111,60,0.15); }

        /* Audiogram dynamic points */
        .audiogram-dot { cursor: pointer; transition: r 0.2s, filter 0.2s; }

        @media (max-width: 950px) {
          .haikyuu-grid { grid-template-columns: 1fr; gap: 3rem; }
          .bottom-cards-panel { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 550px) {
          .bottom-cards-panel { grid-template-columns: 1fr; }
          .haikyuu-grid { padding-top: calc(6rem + env(safe-area-inset-top)); }
        }
      `}</style>

      {/* Dynamic image cropping dialog modal */}
      <AnimatePresence>
        {cropFileSrc && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(10,11,13,0.95)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ background: '#111317', border: '1.5px solid #ff6f3c', borderRadius: '16px', padding: '2rem', textAlign: 'center', maxWidth: '400px', width: '90%' }}>
              <h4 style={{ fontSize: '1rem', color: '#ff6f3c', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>CENTRAL PORTRAIT CROP</h4>
              <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', marginBottom: '1.5rem' }}>Calibrating the character selection image files for display layout.</p>
              <div style={{ position: 'relative', width: '180px', height: '180px', margin: '0 auto 1.5rem', borderRadius: '50%', overflow: 'hidden', border: '2px solid #ff6f3c' }}>
                <img src={cropFileSrc} alt="Crop Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button className="input-glass" style={{ width: 'auto', padding: '0.5rem 1.5rem' }} onClick={() => setCropFileSrc(null)}>Cancel</button>
                <button className="select-card-btn" style={{ fontSize: '0.75rem', padding: '0.6rem 1.5rem' }} onClick={handleApplyCrop}>Apply Portrait</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />

      {/* ══════════════════════════════════════════════════════
          MAIN HERO BODY (SPLIT LEFT DETAILS & RIGHT CHARACTER IMAGE)
      ══════════════════════════════════════════════════════ */}
      <div className="haikyuu-grid">
        
        {/* LEFT COLUMN: HERO INFORMATION PANEL */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.85rem' }}>
          
          {/* Big character name & Inline Edit */}
          <div>
            {isEditing ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', width: '100%', maxWidth: '520px' }}>
                <input 
                  value={draft.fullName}
                  onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                  maxLength={50}
                  placeholder="DISPLAY NAME"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') saveEdit();
                    if (e.key === 'Escape') cancelEdit();
                  }}
                  style={{
                    background: 'transparent',
                    border: '1.5px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: '8px',
                    color: '#ffffff',
                    width: '100%',
                    outline: 'none',
                    padding: '0.1rem 0.5rem',
                    fontSize: 'clamp(3.2rem, 5.5vw, 5.2rem)',
                    fontWeight: 900,
                    letterSpacing: '-0.04em',
                    lineHeight: 0.95,
                    fontFamily: 'Montserrat, sans-serif',
                    textTransform: 'uppercase'
                  }}
                />
                {validationErrors.fullName && (
                  <div style={{ color: '#ff4d4d', fontSize: '0.72rem', fontWeight: 600, paddingLeft: '0.5rem' }}>{validationErrors.fullName}</div>
                )}
              </div>
            ) : (
              <h1 className="title-giant">{currentFullName}.</h1>
            )}

            <div style={{ fontSize: '0.82rem', fontWeight: 800, letterSpacing: '0.12em', color: '#ff6f3c', marginTop: '0.55rem', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              {isEditing ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', flexWrap: 'wrap' }}>
                  <span>{clinicianRole} · @</span>
                  <input 
                    value={draft.username}
                    onChange={(e) => setDraft({ ...draft, username: e.target.value.replace(/\s/g, '').toLowerCase() })}
                    maxLength={20}
                    placeholder="USERNAME"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveEdit();
                      if (e.key === 'Escape') cancelEdit();
                    }}
                    className="text-[16px] md:text-[0.82rem]"
                    style={{
                      background: 'transparent',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      borderRadius: '4px',
                      color: '#ff6f3c',
                      padding: '0.05rem 0.3rem',
                      fontWeight: 800,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      outline: 'none',
                      width: '150px',
                      fontFamily: 'inherit'
                    }}
                  />
                  {usernameStatus === 'taken' && (
                    <span style={{ color: '#ff4d4d', fontSize: '0.72rem', fontWeight: 600, marginLeft: '0.5rem' }}>taken</span>
                  )}
                  {usernameStatus === 'checking' && (
                    <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.72rem', marginLeft: '0.5rem' }}>checking…</span>
                  )}
                  {usernameStatus === 'invalid' && (
                    <span style={{ color: '#ff4d4d', fontSize: '0.72rem', marginLeft: '0.5rem', fontWeight: 600 }}>{usernameReason}</span>
                  )}
                  {usernameStatus === 'available' && draft.username !== form.username && (
                    <span style={{ color: '#00d2ff', fontSize: '0.72rem', marginLeft: '0.5rem', fontWeight: 600 }}>available</span>
                  )}
                </div>
              ) : (
                <span>{clinicianRole} · @{currentUsername.toUpperCase()}</span>
              )}

              <button 
                onClick={() => {
                  playSynthTone('select');
                  if (isEditing) {
                    cancelEdit();
                  } else {
                    startEdit();
                  }
                }}
                onMouseEnter={() => playSynthTone('hover')}
                className="btn-username-pencil"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#ff6f3c',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0.2rem',
                  borderRadius: '4px',
                  outline: 'none'
                }}
              >
                {isEditing ? <X size={13} /> : <Pencil size={13} />}
              </button>
            </div>
          </div>

          {/* Description biography paragraph & Edit Textarea */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', width: '100%', maxWidth: '520px' }}>
            {isEditing ? (
              <>
                <textarea 
                  value={draft.bio}
                  onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
                  maxLength={200}
                  rows={2}
                  placeholder="No bio yet"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      saveEdit();
                    }
                    if (e.key === 'Escape') cancelEdit();
                  }}
                  className="text-base md:text-[0.88rem]"
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: '6px',
                    color: 'rgba(255, 255, 255, 0.65)',
                    width: '100%',
                    outline: 'none',
                    padding: '0.2rem 0.5rem',
                    lineHeight: 1.7,
                    resize: 'none',
                    fontFamily: 'inherit'
                  }}
                />
                {validationErrors.bio && (
                  <div style={{ color: '#ff4d4d', fontSize: '0.72rem', fontWeight: 600, paddingLeft: '0.5rem' }}>{validationErrors.bio}</div>
                )}
                
                {/* Save / Cancel buttons */}
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <button 
                    className="select-card-btn" 
                    style={{ background: 'rgba(255,255,255,0.1)', color: '#ffffff', fontSize: '0.72rem', padding: '0.45rem 1.1rem' }} 
                    onClick={cancelEdit}
                    onMouseEnter={() => playSynthTone('hover')}
                  >
                    CANCEL
                  </button>
                  <button 
                    className="select-card-btn" 
                    style={{ fontSize: '0.72rem', padding: '0.45rem 1.1rem' }}
                    onClick={saveEdit} 
                    disabled={!canSave || saving}
                    onMouseEnter={() => playSynthTone('hover')}
                  >
                    {saving ? 'SYNCING…' : 'SAVE CHANGES'}
                  </button>
                </div>
              </>
            ) : (
              <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7 }}>
                {currentBio}
              </p>
            )}
          </div>

          {/* Solid divider line */}
          <div style={{ width: '100%', height: '1.5px', background: 'rgba(255,255,255,0.1)' }} />

          {/* STACKED PROFILE SECTIONS (Milestones, Timeline, Capabilities) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

            {/* SECTION 1: MILESTONE ACHIEVEMENTS LIST */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <span style={{ fontSize: '0.68rem', fontWeight: 900, color: '#ff6f3c', letterSpacing: '0.12em', textTransform: 'uppercase', display: 'block' }}>
                UNLOCKED MILESTONE SEALS ({statsData.achievements} / {achievementsList.length})
              </span>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }} className="two-col">
                {achievementsList.map((ach) => (
                  <div 
                    key={ach.id} 
                    onMouseEnter={() => playSynthTone('hover')}
                    style={{ background: '#111317', border: `1.5px solid ${ach.earned ? 'rgba(255,111,60,0.2)' : 'rgba(255,255,255,0.03)'}`, borderRadius: '10px', padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem', opacity: ach.earned ? 1 : 0.4, transition: 'all 0.3s ease' }}
                  >
                    <span style={{ fontSize: '1.5rem' }}>{ach.icon}</span>
                    <div>
                      <div style={{ fontSize: '0.74rem', fontWeight: 'bold', color: ach.earned ? '#ffffff' : 'rgba(255,255,255,0.4)' }}>{ach.title}</div>
                      <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.1rem' }}>{ach.earned ? ach.desc : 'Locked'}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div style={{ width: '100%', height: '1.5px', background: 'rgba(255,255,255,0.06)' }} />

            {/* SECTION 2: TIMELINE, ACTIVITY & PREFERENCES */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              
              {/* Segment preferences list */}
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <PrefRow icon={Repeat} label="Spaced Repetition" on />
                <PrefRow icon={Target} label="Daily Study Goal" on={false} />
              </div>

              {/* Recent activity timeline */}
              <div>
                <span style={{ fontSize: '0.68rem', fontWeight: 900, color: '#ff6f3c', letterSpacing: '0.12em', display: 'block', marginBottom: '0.55rem', textTransform: 'uppercase' }}>
                  RECENT CLINICAL EVENTS LOG
                </span>
                <div className="activity-log-container" style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  {activityData.slice(0, 3).map((a, i) => (
                    <div key={i} className="timeline-row" style={{ background: '#111317', border: '1px solid rgba(255,255,255,0.03)', borderRadius: '8px', padding: '0.6rem 0.85rem', fontSize: '0.72rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <span style={{ color: '#ff6f3c', fontWeight: 'bold' }}>{a.action || 'Completed'}: </span>
                        <span style={{ color: 'rgba(255,255,255,0.85)' }}>{a.topic || 'Syllabus Task'}</span>
                      </div>
                      <span style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.3)' }}>{new Date(a.updated_at).toLocaleDateString()}</span>
                    </div>
                  ))}
                  {activityData.length === 0 && (
                    <div style={{ padding: '1rem', textAlign: 'center', fontSize: '0.74rem', color: 'rgba(255,255,255,0.3)' }}>No timeline log matches found.</div>
                  )}
                </div>
              </div>

              {/* Reset & signout controls */}
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button 
                  className="btn-haikyuu-action" 
                  onClick={() => router.push('/forgot-password')}
                  onMouseEnter={() => playSynthTone('hover')}
                >
                  <KeyRound size={12} /> RESET PASSWORD
                </button>
                <button 
                  className="btn-haikyuu-danger" 
                  onClick={async () => { await signOut(); router.replace('/'); }}
                  onMouseEnter={() => playSynthTone('hover')}
                >
                  <LogOut size={12} /> LOGOUT SESSION
                </button>
              </div>

            </div>

            {/* Divider */}
            <div style={{ width: '100%', height: '1.5px', background: 'rgba(255,255,255,0.06)' }} />

            {/* SECTION 3: SUMMARY CLINICAL STATS (MATCHES VOLLEYBALL STAT GAUGES) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.68rem', fontWeight: 900, letterSpacing: '0.12em', color: '#ff6f3c', textTransform: 'uppercase' }}>
                  CLINICAL CAPABILITY GAUGES
                </span>
                <span style={{ fontSize: '0.68rem', color: '#ff6f3c', fontWeight: 800 }}>SYLLABUS PROGRESS: {statsData.progress}%</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <StatGauge label="Acoustic Intellect" value={statsData.terminologies} maxVal={80} />
                <StatGauge label="Decibel Perception" value={statsData.flashcards} maxVal={160} />
                <StatGauge label="Clinical Wisdom" value={statsData.cases} maxVal={12} />
                <StatGauge label="Phonetic Stamina" value={statsData.hours} maxVal={40} />
                <StatGauge label="Empathy Aura" value={statsData.streak} maxVal={20} />
                <StatGauge label="Syllabus progress" value={statsData.progress} maxVal={100} unit="%" />
              </div>
            </div>

          </div>

          </div>

        {/* RIGHT COLUMN: LARGE CHARACTER PORTRAIT */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          
          {/* Huge character portrait card */}
          <div 
            className="profile-portrait-card"
            onMouseEnter={() => setIsAvatarHovered(true)}
            onMouseLeave={() => setIsAvatarHovered(false)}
            style={{ 
              position: 'relative', 
              width: '100%', 
              maxWidth: '340px', 
              height: '420px', 
              borderRadius: '24px', 
              overflow: 'hidden', 
              background: 'linear-gradient(135deg, #111317, #07080a)', 
              border: isAvatarHovered ? '1.5px solid rgba(255, 255, 255, 0.2)' : '1.5px solid rgba(255, 255, 255, 0.06)', 
              boxShadow: isAvatarHovered ? '0 4px 6px rgba(0, 0, 0, 0.2), 0 12px 30px rgba(255, 255, 255, 0.06), 0 30px 60px rgba(255, 255, 255, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.1)' : 'inset 0 1px 0 rgba(255, 255, 255, 0.02)',
              transform: isAvatarHovered ? 'scale(1.02)' : 'scale(1)',
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)' 
            }}
          >
            {currentAvatarSrc ? (
              <img 
                src={currentAvatarSrc} 
                alt="Clinician Portrait" 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover'
                }} 
              />
            ) : (
              <div style={{ 
                width: '100%', 
                height: '100%', 
                background: 'linear-gradient(135deg, #1f232b, #0b0d10)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontSize: '5rem', 
                fontWeight: 900, 
                color: 'rgba(255,255,255,0.05)', 
                letterSpacing: '-0.05em', 
                fontFamily: '"Plus Jakarta Sans", sans-serif'
              }}>
                {initials}
              </div>
            )}
            
            {/* Bottom dark vignette overlay shadow */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #0a0b0d 8%, transparent 40%)', pointerEvents: 'none' }} />

            {/* Float Camera button inside portrait */}
            <div style={{ position: 'absolute', bottom: '1.5rem', right: '1.5rem', zIndex: 10 }}>
              <button 
                onClick={() => fileInputRef.current?.click()}
                onMouseEnter={() => playSynthTone('hover')}
                className="btn-haikyuu-camera"
                style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#ff6f3c', border: 'none', color: '#000000', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 15px rgba(255,111,60,0.3)' }}
              >
                <Camera size={16} />
              </button>
              <input ref={fileInputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={handleAvatarFile} style={{ display: 'none' }} />
            </div>

            {/* If portrait exists, show remove photo trigger */}
            {form.avatarUrl && (
              <button 
                onClick={handleRemovePhoto} 
                onMouseEnter={() => playSynthTone('hover')}
                className="btn-haikyuu-delete"
                style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.6)', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <Trash2 size={13} />
              </button>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};

/* ─────────────────────────────────────────────
  Tympanic Stat Gauge helper component
 ───────────────────────────────────────────── */
const StatGauge = ({ label, value, maxVal = 100, unit = '' }) => {
  const percentage = Math.min(100, Math.max(0, (value / maxVal) * 100));
  return (
    <div className="stat-gauge-row" onMouseEnter={() => playSynthTone('hover')}>
      <span className="stat-gauge-label">{label}</span>
      <div className="stat-gauge-track" style={{ transition: 'all 0.3s' }}>
        <div className="stat-gauge-fill" style={{ width: `${percentage}%` }} />
      </div>
      <span className="stat-gauge-value">{value}{unit}</span>
    </div>
  );
};

/* ─────────────────────────────────────────────
  Learning preference simple toggle row
 ───────────────────────────────────────────── */
const PrefRow = ({ icon: Icon, label, on: initialOn }) => {
  const [on, setOn] = useState(initialOn);

  return (
    <div 
      style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', background: '#111317', border: '1px solid rgba(255,255,255,0.03)', borderRadius: '8px', padding: '0.5rem 0.85rem', flex: '1 0 160px', transition: 'all 0.3s' }}
      onMouseEnter={() => playSynthTone('hover')}
    >
      <Icon size={12} color="#ff6f3c" />
      <span style={{ fontSize: '0.68rem', fontWeight: 'bold', color: 'rgba(255,255,255,0.85)', flex: 1 }}>{label}</span>
      <div 
        className={`toggle-switch ${on ? 'on' : ''}`} 
        onClick={() => { playSynthTone('select'); setOn(!on); }} 
        style={{ scale: 0.75 }}
      >
        <style>{`
          .toggle-switch { width: 44px; height: 24px; border-radius: 100px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12); position: relative; cursor: pointer; transition: all 0.3s; }
          .toggle-switch.on { background: #ff6f3c !important; border-color: #ff6f3c !important; }
          .toggle-knob { position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; border-radius: 50%; background: #ffffff; transition: transform 0.2s; }
          .toggle-switch.on .toggle-knob { transform: translateX(20px); }
        `}</style>
        <div className="toggle-knob" />
      </div>
    </div>
  );
};

export default Profile;