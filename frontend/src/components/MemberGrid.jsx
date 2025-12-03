import { useState, useEffect } from 'react';
import MemberCard from './MemberCard';
import './MemberGrid.css';

function MemberGrid() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [skillFilter, setSkillFilter] = useState('all');

  useEffect(() => {
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    fetch(`${API_URL}/members`)
      .then(res => res.json())
      .then(data => {
        setMembers(data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to load members');
        setLoading(false);
      });
  }, []);

  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(search.toLowerCase()) ||
                         member.bio.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === 'all' || member.role.includes(roleFilter);
    const matchesSkill = skillFilter === 'all' || member.skills.some(s => s.includes(skillFilter));
    return matchesSearch && matchesRole && matchesSkill;
  });

  if (loading) return <div className="loading">Loading members...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="member-grid-container">
      <div className="filters">
        <input
          type="text"
          placeholder="Search by name or bio..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
          <option value="all">All Roles</option>
          <option value="Technical">Technical</option>
          <option value="Non Technical">Non Technical</option>
          <option value="Organizer">Organizer</option>
        </select>
        <select value={skillFilter} onChange={(e) => setSkillFilter(e.target.value)}>
          <option value="all">All Skills</option>
          <option value="Development">Development</option>
          <option value="Leadership">Leadership</option>
          <option value="Marketing">Marketing</option>
        </select>
      </div>
      <div className="member-grid">
        {filteredMembers.map(member => (
          <MemberCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
}

export default MemberGrid;
