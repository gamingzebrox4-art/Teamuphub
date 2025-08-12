import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTeams, createTeam, applyToRole } from '../store/slices/teamsSlice.js';
import GlassCard from '../components/GlassCard.jsx';
import Button from '../components/ui/Button.jsx';

export default function Teams() {
  const dispatch = useDispatch();
  const { ids, entities, loading } = useSelector((s) => s.teams);
  const [name, setName] = useState('Dream Devs');
  const [description, setDescription] = useState('We build cool apps');

  useEffect(() => { dispatch(fetchTeams()); }, [dispatch]);

  const onCreate = () => {
    dispatch(createTeam({ name, description, tags: ['react', 'design'], roles: [{ title: 'Frontend Developer', description: 'React', requiredSkills: ['React'] }] }));
  };

  return (
    <div>
      <div className="flex items-end gap-3">
        <div className="flex-1 grid md:grid-cols-2 gap-3">
          <input className="rounded-xl bg-muted/30 px-4 py-3" placeholder="Team name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="rounded-xl bg-muted/30 px-4 py-3" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <Button onClick={onCreate}>Create Team</Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {loading && <div>Loading...</div>}
        {ids.map((id) => {
          const t = entities[id];
          return (
            <GlassCard key={id}>
              <h3 className="font-semibold text-lg">{t.name}</h3>
              <p className="text-sm text-muted-foreground">{t.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {t.roles?.map((r) => (
                  <div key={r._id} className="text-xs bg-muted/50 px-2 py-1 rounded-xl">
                    {r.title} {r.optimisticApplied && <span className="text-primary">(applied…)</span>}
                  </div>
                ))}
              </div>
              <div className="mt-4">
                {t.roles?.filter((r) => !r.isFilled).slice(0,1).map((r) => (
                  <Button key={r._id} onClick={() => dispatch(applyToRole({ teamId: t._id, roleId: r._id }))}>Apply to {r.title}</Button>
                ))}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}