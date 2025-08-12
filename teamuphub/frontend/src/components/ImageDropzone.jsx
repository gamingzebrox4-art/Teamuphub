import { useCallback, useState } from 'react';
import api from '../utils/axios.js';

export default function ImageDropzone({ onUploaded }) {
  const [drag, setDrag] = useState(false);
  const [loading, setLoading] = useState(false);
  const onDrop = useCallback(async (e) => {
    e.preventDefault(); e.stopPropagation(); setDrag(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    const form = new FormData();
    form.append('image', file);
    setLoading(true);
    try {
      const { data } = await api.post('/upload/image', form, { headers: { 'Content-Type': 'multipart/form-data' } });
      onUploaded?.(data.url);
    } finally { setLoading(false); }
  }, [onUploaded]);

  return (
    <div
      onDragOver={(e)=>{e.preventDefault(); setDrag(true);}}
      onDragLeave={(e)=>{e.preventDefault(); setDrag(false);}}
      onDrop={onDrop}
      className={`rounded-2xl border border-dashed p-6 text-center ${drag ? 'border-primary' : 'border-muted'} ${loading ? 'opacity-60' : ''}`}
    >
      {loading ? 'Uploading…' : 'Drag & drop image here'}
    </div>
  );
}