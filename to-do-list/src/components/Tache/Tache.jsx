import { useState, useEffect } from 'react';
import Badge from 'react-bootstrap/Badge';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { getCouleurDate, getTexteEcheance, getPrioriteInfo } from '../../utils/helpers';
import './Tache.css';

function Tache({ tache, onUpdate, onDelete, onValidate, toutesCategories }) {
    const [estComplet, setEstComplet] = useState(false);
    const [showEdit, setShowEdit] = useState(false);
    const [editForm, setEditForm] = useState({ ...tache });

    useEffect(() => { setEditForm({ ...tache }); }, [tache]);

    const prioInfo = getPrioriteInfo(tache.priorite);

    const handleSave = () => {
        onUpdate(tache.id, editForm);
        setShowEdit(false);
    };

    return (
        <div className="tache-card">
            <div className="tache-header">
                <div className="tache-title-section" onClick={() => setEstComplet(!estComplet)}>
                    <div className="tache-title-group">
                        <h3 className="tache-title">{tache.title}</h3>
                        <Badge className={`priorite-tag ${prioInfo.colorClass}`} pill>{prioInfo.label}</Badge>
                        <Badge bg={tache.etat === 'Réussi' ? 'success' : tache.etat === 'Nouveau' ? 'info' : tache.etat === 'Abandonné' ? 'danger' : 'secondary'}>
                            {tache.etat}
                        </Badge>
                    </div>
                    <div className="tache-badges">
                        {tache.dossiers?.map((d, i) => <span key={i} className="folder-badge">{d.title}</span>)}
                    </div>
                </div>
                <div className="tache-actions">
                    {tache.etat !== 'Réussi' && <button className="btn-action-tache validate" onClick={() => onValidate(tache.id)}>✅</button>}
                    <button className="btn-action-tache edit" onClick={() => setShowEdit(true)}>✏️</button>
                    <button className="btn-action-tache delete" onClick={() => onDelete(tache.id)}>🗑️</button>
                    <span className={`tache-date ${getCouleurDate(tache.date_echeance)}`}>{getTexteEcheance(tache.date_echeance)}</span>
                    <button className={`tache-toggle-btn ${estComplet ? 'open' : ''}`} onClick={() => setEstComplet(!estComplet)}>▶</button>
                </div>
            </div>
            {estComplet && (
                <div className="tache-body">
                    <p className="tache-desc">{tache.description || "Aucune description"}</p>
                    <div className="tache-meta">
                        <div><strong>Création :</strong> {tache.date_creation}</div>
                        <div><strong>Échéance :</strong> {tache.date_echeance}</div>
                        {tache.equipiers?.length > 0 && <div><strong>Équipe :</strong> {tache.equipiers.map(e => e.name).join(', ')}</div>}
                    </div>
                </div>
            )}
            <Modal show={showEdit} onHide={() => setShowEdit(false)} centered>
                <Modal.Header closeButton><Modal.Title>Modifier</Modal.Title></Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3"><Form.Label>Titre</Form.Label><Form.Control type="text" value={editForm.title} onChange={e => setEditForm({ ...editForm, title: e.target.value })} /></Form.Group>
                        <Form.Group className="mb-3"><Form.Label>Description</Form.Label><Form.Control as="textarea" rows={3} value={editForm.description} onChange={e => setEditForm({ ...editForm, description: e.target.value })} /></Form.Group>
                        <div className="row">
                            <Form.Group className="col-6 mb-3"><Form.Label>État</Form.Label><Form.Select value={editForm.etat} onChange={e => setEditForm({ ...editForm, etat: e.target.value })}><option>Nouveau</option><option>En attente</option><option>Réussi</option><option>Abandonné</option></Form.Select></Form.Group>
                            <Form.Group className="col-6 mb-3"><Form.Label>Priorité</Form.Label><Form.Select value={editForm.priorite} onChange={e => setEditForm({ ...editForm, priorite: parseInt(e.target.value) })}><option value="5">5 - Critique</option><option value="4">4 - Haute</option><option value="3">3 - Moyenne</option><option value="2">2 - Basse</option><option value="1">1 - Très basse</option></Form.Select></Form.Group>
                        </div>
                        <Form.Group className="mb-3"><Form.Label>Échéance</Form.Label><Form.Control type="datetime-local" value={editForm.date_echeance.replace(' ', 'T').substring(0, 16)} onChange={e => setEditForm({ ...editForm, date_echeance: e.target.value.replace('T', ' ') })} /></Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer><Button variant="secondary" onClick={() => setShowEdit(false)}>Annuler</Button><Button variant="primary" onClick={handleSave}>Enregistrer</Button></Modal.Footer>
            </Modal>
        </div>
    );
}
export default Tache;