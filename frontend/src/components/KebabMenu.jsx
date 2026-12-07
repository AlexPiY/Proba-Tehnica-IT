import { useState } from 'react';

export default function KebabMenu({ onEdit, onDelete }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="kebab">
      <button type="button" className="kebab__btn" aria-label="Optiuni" onClick={() => setOpen(!open)}>...</button>
      {open && (
        <div className="kebab__menu" onMouseLeave={() => setOpen(false)}>
          <button type="button" onClick={() => { setOpen(false); onEdit(); }}>Edit</button>
          <button type="button" className="danger" onClick={() => { setOpen(false); onDelete(); }}>Delete video</button>
        </div>
      )}
    </div>
  );
}
