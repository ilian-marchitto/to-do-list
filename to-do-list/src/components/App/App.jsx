import { useState, useEffect } from 'react';
import './App.css';
import backupData from '../../data/backup.json';
import Header from '../Header/Header';
import Tache from '../Tache/Tache';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { fusionnerTachesEtDossiers, trierTaches, filtrerTaches } from '../../utils/helpers';

const DropdownCheckbox = ({ name, options, selected, onChange, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const handleCheck = (val) => {
    const newSelected = selected.includes(val) ? selected.filter(item => item !== val) : [...selected, val];
    onChange({ target: { name, value: newSelected } });
  };
  return (
    <div className="dropdown-custom-container">
      <div className={`form-select form-select-sm text-secondary text-truncate shadow-sm dropdown-trigger ${selected.length > 0 ? 'has-selection' : ''}`} onClick={() => setIsOpen(!isOpen)}>
        {selected.length === 0 ? placeholder : `${selected.length} sél.`}
      </div>
      {isOpen && (
        <>
          <div className="dropdown-overlay" onClick={() => setIsOpen(false)} />
          <div className="dropdown-menu-custom">
            {options.map(opt => (
              <div className="form-check mb-1" key={opt.value}>
                <input className="form-check-input" type="checkbox" id={`${name}-${opt.value}`} checked={selected.includes(opt.value)} onChange={() => handleCheck(opt.value)} />
                <label className="form-check-label text-secondary dropdown-label" htmlFor={`${name}-${opt.value}`}>{opt.label}</label>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

function App() {
  const getTodayEnd = () => `${new Date().toISOString().split('T')[0]} 23:59`;

  const getNextTitleNumber = (taskList) => {
    const numbers = taskList.map(t => {
      const match = t.title.match(/^(\d+)/);
      return match ? parseInt(match[1], 10) : 0;
    });
    const max = numbers.length > 0 ? Math.max(...numbers) : 0;
    return `${max + 1}. `;
  };

  const [taches, setTaches] = useState(() => {
    const savedTaches = localStorage.getItem('todolist_taches');
    return savedTaches ? JSON.parse(savedTaches) : fusionnerTachesEtDossiers(backupData);
  });

  const [showAddModal, setShowAddModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', priorite: 3, etat: 'Nouveau', date_echeance: getTodayEnd(), dossiers: [] });
  const [errors, setErrors] = useState({ title: false, date_echeance: false });
  const [critereTri, setCritereTri] = useState('defaut');
  const [filtres, setFiltres] = useState({ recherche: '', etats: [], priorites: [], categories: [], dates: [] });

  useEffect(() => {
    localStorage.setItem('todolist_taches', JSON.stringify(taches));
  }, [taches]);

  const toutesCategories = backupData.dossiers;
  const tousEtats = ["Nouveau", "En attente", "Réussi", "Abandonné"];

  const openAddModal = () => {
    setNewTask({
      ...newTask,
      title: getNextTitleNumber(taches),
      date_echeance: getTodayEnd()
    });
    setShowAddModal(true);
  };

  const handleAddTache = () => {
    const nextNum = getNextTitleNumber(taches);
    const isTitleEmpty = !newTask.title.trim() || newTask.title === nextNum;
    const newErrors = { title: isTitleEmpty, date_echeance: !newTask.date_echeance };
    setErrors(newErrors);
    if (newErrors.title || newErrors.date_echeance) return;
    const maxId = taches.reduce((max, t) => (t.id > max ? t.id : max), 0);
    setTaches([...taches, { ...newTask, id: maxId + 1, date_creation: new Date().toISOString().split('T')[0], equipiers: [] }]);
    setShowAddModal(false);
  };

  const deleteTache = (id) => {
    if (window.confirm("Supprimer définitivement cette tâche ?")) {
      setTaches(prev => prev.filter(t => t.id !== id));
    }
  };

  const validateTache = (id) => {
    setTaches(prev => prev.map(t => t.id === id ? { ...t, etat: 'Réussi' } : t));
  };

  const updateTache = (id, updatedData) => {
    setTaches(prev => prev.map(t => t.id === id ? { ...t, ...updatedData } : t));
  };

  const exportToJson = async () => {
    const rawTaches = taches.map(({ dossiers, ...reste }) => reste);
    const relations = [];
    taches.forEach(t => { if (t.dossiers) t.dossiers.forEach(d => relations.push({ tache: t.id, dossier: d.id })); });
    const jsonData = JSON.stringify({ taches: rawTaches, dossiers: toutesCategories, relations }, null, 2);
    if ("showSaveFilePicker" in window) {
      try {
        const handle = await window.showSaveFilePicker({ suggestedName: 'backup.json', types: [{ description: 'JSON File', accept: { 'application/json': ['.json'] } }] });
        const writable = await handle.createWritable();
        await writable.write(jsonData);
        await writable.close();
        return;
      } catch (err) { if (err.name === 'AbortError') return; }
    }
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = 'backup.json'; link.click();
    URL.revokeObjectURL(url);
  };

  const resetToOriginal = () => {
    if (window.confirm("Reset complet ?")) {
      setTaches(fusionnerTachesEtDossiers(backupData));
      localStorage.removeItem('todolist_taches');
    }
  };

  const tachesFiltrees = filtrerTaches(taches, filtres);
  const tachesTriees = trierTaches(tachesFiltrees, critereTri);

  return (
    <div className="App">
      <Header totalTaches={taches.length} totalNonFinies={taches.filter(t => t.etat === 'En attente' || t.etat === 'Nouveau').length} />
      <div className="system-toolbar">
        <button className="btn-system btn-add" onClick={openAddModal}>+ Nouvelle Tâche</button>
        <div className="d-flex gap-2">
          <button className="btn-system btn-download" onClick={exportToJson}>Sauvegarder</button>
          <button className="btn-system btn-full-reset" onClick={resetToOriginal}>Reset</button>
        </div>
      </div>
      <div className="filter-container">
        <div className="d-flex gap-2 mb-2">
          <input type="text" className="form-control form-control-sm bg-light search-input" placeholder="Rechercher..." value={filtres.recherche} onChange={(e) => setFiltres({ ...filtres, recherche: e.target.value })} />
          <select className="form-select form-select-sm bg-light sort-select" value={critereTri} onChange={(e) => setCritereTri(e.target.value)}>
            <option value="defaut">Tri</option>
            <option value="date_croissant">Proche</option>
            <option value="date_decroissant">Loin</option>
            <option value="priorite">Prio</option>
          </select>
        </div>
        <div className="row g-1 mb-1">
          <div className="col-3"><DropdownCheckbox name="etats" placeholder="États" options={tousEtats.map(e => ({ value: e, label: e }))} selected={filtres.etats} onChange={(e) => setFiltres({ ...filtres, etats: e.target.value })} /></div>
          <div className="col-3"><DropdownCheckbox name="priorites" placeholder="Prio" options={[{ value: '5', label: 'Critique' }, { value: '4', label: 'Haute' }, { value: '3', label: 'Moyenne' }, { value: '2', label: 'Basse' }, { value: '1', label: 'Très basse' }]} selected={filtres.priorites} onChange={(e) => setFiltres({ ...filtres, priorites: e.target.value })} /></div>
          <div className="col-3"><DropdownCheckbox name="categories" placeholder="Cat." options={toutesCategories.map(c => ({ value: c.title, label: c.title }))} selected={filtres.categories} onChange={(e) => setFiltres({ ...filtres, categories: e.target.value })} /></div>
          <div className="col-3"><DropdownCheckbox name="dates" placeholder="Éché." options={[{ value: 'date-overdue', label: 'Retard' }, { value: 'date-danger', label: '<24h' }, { value: 'date-warning', label: '<3j' }, { value: 'date-info', label: '<1s' }, { value: 'date-success', label: '>1s' }]} selected={filtres.dates} onChange={(e) => setFiltres({ ...filtres, dates: e.target.value })} /></div>
        </div>
      </div>
      <ul className="taches-list">
        {tachesTriees.map(tache => (
          <Tache key={tache.id} tache={tache} onUpdate={updateTache} onDelete={deleteTache} onValidate={validateTache} toutesCategories={toutesCategories} />
        ))}
      </ul>
      <Modal show={showAddModal} onHide={() => setShowAddModal(false)} centered>
        <Modal.Header closeButton><Modal.Title>Nouvelle Tâche</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3"><Form.Label>Titre</Form.Label><Form.Control type="text" isInvalid={errors.title} value={newTask.title} onChange={e => { setNewTask({ ...newTask, title: e.target.value }); setErrors({ ...errors, title: false }); }} /><Form.Control.Feedback type="invalid">Le titre est obligatoire.</Form.Control.Feedback></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Description</Form.Label><Form.Control as="textarea" rows={2} value={newTask.description} onChange={e => setNewTask({ ...newTask, description: e.target.value })} /></Form.Group>
            <div className="row">
              <Form.Group className="col-6 mb-3"><Form.Label>Priorité</Form.Label><Form.Select value={newTask.priorite} onChange={e => setNewTask({ ...newTask, priorite: parseInt(e.target.value) })}><option value="5">Critique</option><option value="4">Haute</option><option value="3">Moyenne</option><option value="2">Basse</option><option value="1">Très basse</option></Form.Select></Form.Group>
              <Form.Group className="col-6 mb-3"><Form.Label>Catégorie</Form.Label><Form.Select onChange={e => { const cat = toutesCategories.find(c => c.id === parseInt(e.target.value)); setNewTask({ ...newTask, dossiers: cat ? [cat] : [] }); }}><option value="">Aucune</option>{toutesCategories.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}</Form.Select></Form.Group>
            </div>
            <Form.Group className="mb-3"><Form.Label>Échéance</Form.Label><Form.Control type="datetime-local" isInvalid={errors.date_echeance} value={newTask.date_echeance.replace(' ', 'T')} onChange={e => { setNewTask({ ...newTask, date_echeance: e.target.value.replace('T', ' ') }); setErrors({ ...errors, date_echeance: false }); }} /><Form.Control.Feedback type="invalid">L'échéance est obligatoire.</Form.Control.Feedback></Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer><Button variant="primary" className="w-100" onClick={handleAddTache}>Créer la tâche</Button></Modal.Footer>
      </Modal>
    </div>
  );
}
export default App;