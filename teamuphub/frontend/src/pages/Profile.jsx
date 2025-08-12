import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyProfile, updateMyProfile } from '../store/slices/profileSlice.js';
import Button from '../components/ui/Button.jsx';
import GlassCard from '../components/GlassCard.jsx';
import ImageDropzone from '../components/ImageDropzone.jsx';

export default function Profile() {
  const dispatch = useDispatch();
  const { data } = useSelector((s) => s.profile);
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');

  useEffect(() => { dispatch(fetchMyProfile()); }, [dispatch]);
  useEffect(() => { if (data) { setName(data.name || ''); setBio(data.bio || ''); setAvatarUrl(data.avatarUrl || ''); } }, [data]);

  const onSave = () => {
    dispatch(updateMyProfile({ name, bio, avatarUrl }));
  };

  return (
    <div className="max-w-2xl mx-auto">
      <GlassCard>
        <div className="flex gap-4 items-center">
          <img src={avatarUrl || 'https://i.pravatar.cc/100'} alt="avatar" className="w-20 h-20 rounded-2xl object-cover" />
          <div className="flex-1 grid md:grid-cols-2 gap-3">
            <input className="rounded-xl bg-muted/30 px-4 py-3" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <input className="rounded-xl bg-muted/30 px-4 py-3" placeholder="Avatar URL" value={avatarUrl} onChange={(e) => setAvatarUrl(e.target.value)} />
          </div>
        </div>
        <textarea className="mt-4 w-full rounded-xl bg-muted/30 px-4 py-3" rows="4" placeholder="Bio" value={bio} onChange={(e) => setBio(e.target.value)} />
        <div className="mt-4">
          <ImageDropzone onUploaded={setAvatarUrl} />
        </div>
        <Button className="mt-4" onClick={onSave}>Save</Button>
      </GlassCard>
    </div>
  );
}