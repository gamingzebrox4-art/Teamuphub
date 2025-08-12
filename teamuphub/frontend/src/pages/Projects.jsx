import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProjects, createProject } from '../store/slices/projectsSlice.js';
import { placeBid } from '../store/slices/bidsSlice.js';
import GlassCard from '../components/GlassCard.jsx';
import Button from '../components/ui/Button.jsx';

export default function Projects() {
  const dispatch = useDispatch();
  const { ids, entities } = useSelector((s) => s.projects);
  const myBids = useSelector((s) => s.bids.items);
  const [title, setTitle] = useState('Landing Page Revamp');
  const [budgetMin, setBudgetMin] = useState(500);
  const [budgetMax, setBudgetMax] = useState(1500);

  useEffect(() => { dispatch(fetchProjects()); }, [dispatch]);

  const onCreate = () => {
    dispatch(createProject({ title, description: 'Make it pop', budgetMin, budgetMax, skills: ['React', 'CSS'] }));
  };

  const bidFor = (projectId) => {
    const amount = 900; const message = 'I can deliver in a week';
    dispatch(placeBid({ projectId, amount, message }));
  };

  return (
    <div>
      <div className="flex items-end gap-3">
        <div className="flex-1 grid md:grid-cols-3 gap-3">
          <input className="rounded-xl bg-muted/30 px-4 py-3" placeholder="Project title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input className="rounded-xl bg-muted/30 px-4 py-3" type="number" placeholder="Budget min" value={budgetMin} onChange={(e) => setBudgetMin(+e.target.value)} />
          <input className="rounded-xl bg-muted/30 px-4 py-3" type="number" placeholder="Budget max" value={budgetMax} onChange={(e) => setBudgetMax(+e.target.value)} />
        </div>
        <Button onClick={onCreate}>Post Project</Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {ids.map((id) => {
          const p = entities[id];
          const hasBid = myBids.some((b) => (b.project?._id || b.project) === p._id);
          return (
            <GlassCard key={id}>
              <h3 className="font-semibold text-lg">{p.title}</h3>
              <p className="text-sm text-muted-foreground">${p.budgetMin} - ${p.budgetMax}</p>
              <div className="mt-2 text-xs">{p.skills?.join(', ')}</div>
              <div className="mt-4">
                <Button disabled={hasBid} onClick={() => bidFor(p._id)}>{hasBid ? 'Bid Placed' : 'Place Bid'}</Button>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}