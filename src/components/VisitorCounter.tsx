import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const VISIT_SESSION_KEY = 'zorvex-visitor-counted';

export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const hasCountedThisSession = Boolean(sessionStorage.getItem(VISIT_SESSION_KEY));

    const loadCount = async () => {
      try {
        const { data, error } = await supabase.rpc(
          hasCountedThisSession ? 'get_visitor_count' : 'increment_visitor_count'
        );
        if (error || typeof data !== 'number' || !Number.isFinite(data)) return;
        if (!hasCountedThisSession) sessionStorage.setItem(VISIT_SESSION_KEY, 'true');
        if (active) setCount(data);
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
