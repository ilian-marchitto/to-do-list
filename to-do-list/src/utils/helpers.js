export const getCouleurDate = (dateEcheance) => {
    const aujourdHui = new Date();
    const echeance = new Date(dateEcheance);
    const differenceHeures = (echeance - aujourdHui) / (1000 * 60 * 60);

    if (differenceHeures < 0) return 'date-overdue';
    if (differenceHeures <= 24) return 'date-danger';
    if (differenceHeures <= 72) return 'date-warning';
    if (differenceHeures <= 168) return 'date-info';
    return 'date-success';
};

export const getTexteEcheance = (dateEcheance) => {
    const aujourdHui = new Date();
    const echeance = new Date(dateEcheance);
    const differenceMs = echeance - aujourdHui;
    const jours = Math.floor(Math.abs(differenceMs) / (1000 * 60 * 60 * 24));
    const heures = Math.floor((Math.abs(differenceMs) % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    return differenceMs > 0
        ? `⏳ ${jours}j ${heures}h`
        : `⚠️ Retard ${jours}j ${heures}h`;
};

export const getPrioriteInfo = (priorite) => {
    switch (priorite) {
        case 5: return { label: "Critique", colorClass: "prio-critique" };
        case 4: return { label: "Haute", colorClass: "prio-haute" };
        case 3: return { label: "Moyenne", colorClass: "prio-moyenne" };
        case 2: return { label: "Basse", colorClass: "prio-basse" };
        case 1: return { label: "Très basse", colorClass: "prio-tres-basse" };
        default: return { label: "Inconnue", colorClass: "prio-unknown" };
    }
};

export const fusionnerTachesEtDossiers = (data) => {
    return data.taches.map(tache => {
        const dossiersDeLaTache = data.relations
            .filter(rel => rel.tache === tache.id)
            .map(rel => data.dossiers.find(d => d.id === rel.dossier));
        return { ...tache, dossiers: dossiersDeLaTache };
    });
};

export const trierTaches = (taches, critereTri) => {
    return [...taches].sort((a, b) => {
        switch (critereTri) {
            case 'date_croissant': return new Date(a.date_echeance) - new Date(b.date_echeance);
            case 'date_decroissant': return new Date(b.date_echeance) - new Date(a.date_echeance);
            case 'priorite': return b.priorite - a.priorite;
            case 'etat': return a.etat.localeCompare(b.etat);
            case 'categorie':
                const catA = a.dossiers?.[0]?.title || 'ZZZ';
                const catB = b.dossiers?.[0]?.title || 'ZZZ';
                return catA.localeCompare(catB);
            default: return a.id - b.id;
        }
    });
};

export const filtrerTaches = (taches, filtres) => {
    return taches.filter(tache => {
        if (filtres.recherche) {
            const rechercheMin = filtres.recherche.toLowerCase();
            const titreMatch = tache.title.toLowerCase().includes(rechercheMin);
            const descMatch = tache.description?.toLowerCase().includes(rechercheMin);
            if (!titreMatch && !descMatch) return false;
        }

        if (filtres.etats.length > 0 && !filtres.etats.includes(tache.etat)) {
            return false;
        }

        if (filtres.priorites.length > 0 && !filtres.priorites.includes(tache.priorite.toString())) {
            return false;
        }

        if (filtres.categories.length > 0) {
            const aDossier = tache.dossiers.some(d => filtres.categories.includes(d.title));
            if (!aDossier) return false;
        }

        if (filtres.dates.length > 0) {
            const couleur = getCouleurDate(tache.date_echeance);
            if (!filtres.dates.includes(couleur)) return false;
        }

        return true;
    });
};