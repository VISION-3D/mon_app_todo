`README.md`

````markdown
# 📝 ToDo App avec Redux Toolkit

Cette application est un gestionnaire de tâches simple développé avec **React + Redux Toolkit**.  
Elle permet de :
- Ajouter une nouvelle tâche
- Modifier une tâche existante
- Marquer une tâche comme effectuée / non effectuée
- Filtrer les tâches par statut (toutes / effectuées / non effectuées)

2. Installer les dépendances :

```bash
npm install
```

3. Lancer l’application :

```bash
npm start
```

---

## 📂 Arborescence

```
src/
├── components/
│   ├── AddTask.jsx
│   ├── Task.jsx
│   ├── TaskList.jsx
│   └── Filter.jsx
│
├── store/
│   └── index.js
│
├── App.jsx
├── index.js
└── App.css
```

---

## ✅ Fonctionnalités

* **Ajouter une tâche** via le champ de saisie
* **Cocher/décocher une tâche** pour changer son état
* **Modifier une tâche** en texte
* **Filtrer les tâches** selon le statut

Technologies utilisées

* React
* Redux Toolkit
* React Redux
