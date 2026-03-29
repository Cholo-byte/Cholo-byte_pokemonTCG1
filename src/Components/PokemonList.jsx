import { useState } from 'react';
import { useGetCardsQuery } from '../Features/pokemonApi';

const PokemonList = () => {
  const [search, setSearch] = useState('');
  const { data, error, isLoading } = useGetCardsQuery(search);

  return (
    <div style={{ padding: '20px' }}>
      {/* 🔍 SEARCH BAR */}
      <input
        type="text"
        placeholder="Search Pokémon..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: '100%',
          padding: '10px',
          marginBottom: '20px',
          fontSize: '16px',
        }}
      />

      {isLoading && <p>Loading...</p>}
      {error && <p>Error loading cards</p>}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '15px',
        }}
      >
        {data?.data.map((card) => (
          <div
            key={card.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '10px',
              padding: '10px',
              textAlign: 'center',
              background: '#fff',
            }}
          >
            <h3>{card.name}</h3>
            <img src={card.images.small} alt={card.name} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PokemonList;