import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit as limitTo,
  orderBy,
  query,
  setDoc,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Platform, VideoRow } from '@/lib/videos';

const COLLECTION = 'latest_videos';

/** Newest first. Pass a number to cap how many are returned. */
export async function listVideos(max?: number): Promise<VideoRow[]> {
  const q = max
    ? query(collection(db, COLLECTION), orderBy('created_at', 'desc'), limitTo(max))
    : query(collection(db, COLLECTION), orderBy('created_at', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<VideoRow, 'id'>) }));
}

export interface NewVideo {
  platform: Platform;
  video_id: string;
  url: string;
  title: string;
  thumbnail_url: string;
}

/** Adds a video. Returns 'duplicate' if the same platform + video id already exists. */
export async function addVideo(video: NewVideo): Promise<'ok' | 'duplicate'> {
  // Deterministic id = built-in uniqueness for (platform, video_id).
  const ref = doc(db, COLLECTION, `${video.platform}_${video.video_id}`);
  const existing = await getDoc(ref);
  if (existing.exists()) return 'duplicate';
  await setDoc(ref, { ...video, created_at: new Date().toISOString() });
  return 'ok';
}

export async function deleteVideo(id: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION, id));
}
