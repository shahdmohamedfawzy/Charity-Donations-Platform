import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getNavItems } from '../app/app.routes';

const CARDS_PER_PAGE = 3;
const TRANSITION_MS = 500;

// The home page for every role. The cards come from the role matrix.
export default function HomePage({ role }) {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [transition, setTransition] = useState('');

  const items = getNavItems(role);
  const pageCount = Math.ceil(items.length / CARDS_PER_PAGE);
  const visible = items.slice(page * CARDS_PER_PAGE, (page + 1) * CARDS_PER_PAGE);

  const changePage = (step, name) => {
    setTransition(name);
    setTimeout(() => {
      setPage((current) => (current + step + pageCount) % pageCount);
      setTransition('');
    }, TRANSITION_MS);
  };

  return (
    <div>
      <div className="home-container">
        <div className="home-hero">
          <h1>Donate For<br />A Better World</h1>
          <p>“Giving does not only precede receiving; it is the reason for it. It is in giving that we receive.”</p>
          <button className="explore" onClick={() => window.scrollTo({ top: 700, behavior: 'smooth' })}>Explore</button>
        </div>
      </div>
      <div className="home-buttons-container">
        {pageCount > 1 && (
          <button className="button-slider" aria-label="Previous" onClick={() => changePage(-1, 'prev')}>{'<'}</button>
        )}
        <div className={`buttons-wrapper ${transition}`}>
          {visible.map(({ path, label, Icon }) => (
            <button key={path} className="home-button" onClick={() => navigate(path)}>
              <Icon sx={{ fontSize: 40, marginBottom: '10px' }} />
              <div>{label}</div>
            </button>
          ))}
        </div>
        {pageCount > 1 && (
          <button className="button-slider" aria-label="Next" onClick={() => changePage(1, 'next')}>{'>'}</button>
        )}
      </div>
    </div>
  );
}
