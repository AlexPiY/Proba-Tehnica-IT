import { useEffect, useState } from 'react';
import { getTags } from '../api/client.js';
import { FilterIcon } from './Icons.jsx';

export default function TagFilter({ selected, onChange }) {
  const [open, setOpen] = useState(false);
  const [allTags, setAllTags] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    getTags().then(setAllTags).catch(() => setAllTags([]));
  }, []);

  const visible = allTags.filter((t) => t.includes(search.trim().toLowerCase()));

  const toggle = (tag) =>
    onChange(selected.includes(tag) ? selected.filter((t) => t !== tag) : [...selected, tag]);

  return (
    <div className="filter">
      <button type="button" className="btn btn--small" onClick={() => setOpen(!open)} aria-expanded={open}>
        <FilterIcon width={14} height={14} /> Filters {selected.length > 0 && `(${selected.length})`}
      </button>

      {open && (
        <div className="filter__menu">
          <h4>FILTER BY TAGS</h4>
          <input
            type="search"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <ul className="filter__list">
            {visible.length === 0 && <li className="muted">Niciun tag gasit</li>}
            {visible.map((tag) => (
              <li key={tag}>
                <label>
                  <input type="checkbox" checked={selected.includes(tag)} onChange={() => toggle(tag)} />
                  {tag}
                </label>
              </li>
            ))}
          </ul>

          {selected.length > 0 && (
            <button type="button" className="btn btn--small" onClick={() => onChange([])}>Sterge filtrele</button>
          )}
        </div>
      )}

      {selected.length > 0 && (
        <div className="filter__chips">
          {selected.map((t) => (
            <button type="button" key={t} className="tag tag--active" onClick={() => toggle(t)}>{t} X</button>
          ))}
        </div>
      )}
    </div>
  );
}
