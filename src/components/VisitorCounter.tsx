import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';
import { doc, getDoc, increment, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const VISIT_SESSION_KEY = 'zorvex-visitor-counted';

export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const hasCountedThisSession = Boolean(sessionStorage.getItem(VISIT_SESSION_KEY));

    const loadCount = async () => {
      try {
        const ref = doc(db, 'site_metrics', 'main');
        if (!hasCountedThisSession) {
          // Atomic +1 (creates the document on the very first visit).
          await setDoc(ref, { visit_count: increment(1) }, { merge: true });
          sessionStorage.setItem(VISIT_SESSION_KEY, 'true');
        }
        const snap = await getDoc(ref);
        const value = snap.data()?.visit_count;
        if (typeof value !== 'number' || !Number.isFinite(value)) return;
        if (active) setCount(value);
      } catch {
        return;
      }
    };

    void loadCount();

    return () => {
      active = false;
    };
  }, []);

  if (count === null) return null;

  return (
    <div className="visitor-counter" aria-label={`${count.toLocaleString()} visits`}>
      <span className="visitor-counter__icon" aria-hidden="true">
        <Eye size={14} />
      </span>
      <span>
        <span className="visitor-counter__label">VISITORS</span>
        <span className="visitor-counter__value">{count.toLocaleString()}</span>
      </span>
    </div>
  );
}
