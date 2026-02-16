// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
import React, { useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import AddRecipeForm from './components/AddRecipeForm';
import RecipeList from './components/RecipeList';
import RecipeDetails from './components/RecipeDetails';
import EditRecipeForm from './components/EditRecipeForm';
import SearchBar from './components/SearchBar';
import FavoritesList from './components/FavoritesList';
import RecommendationsList from './components/RecommendationsList';
import useRecipeStore from './store/recipeStore';

function App() {
  const setRecipes = useRecipeStore(state => state.setRecipes);

  useEffect(() => {
    const initial = [
      { id: 1, title: 'Spaghetti Bolognese', description: 'A classic Italian pasta dish with rich meat sauce.' },
      { id: 2, title: 'Avocado Toast', description: 'Toasted bread topped with smashed avocado, lemon and chili flakes.' },
      { id: 3, title: 'Chicken Curry', description: 'Spicy and creamy curry with tender chicken pieces.' }
    ];
    setRecipes(initial);
  }, [setRecipes]);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: 960, margin: '0 auto', padding: 16 }}>
      <header style={{ backgroundColor: '#0b3d91', color: 'white', padding: 12, borderRadius: 6 }}>
        <h1 style={{ margin: 0 }}>Recipe Sharing App</h1>
        <nav style={{ marginTop: 8 }}>
          <Link to="/" style={{ color: 'white', marginRight: 12, textDecoration: 'none' }}>Home</Link>
        </nav>
      </header>

      <main style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20, marginTop: 20 }}>
        <section>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <AddRecipeForm />
                  <SearchBar />
                  <RecipeList />
                </>
              }
            />
            <Route path="/recipes/:id" element={<RecipeDetails />} />
            <Route path="/edit/:id" element={<EditRecipeForm />} />
          </Routes>
        </section>

        <aside style={{ borderLeft: '1px solid #eee', paddingLeft: 16 }}>
          <FavoritesList />
          <hr style={{ margin: '16px 0' }} />
          <RecommendationsList />
        </aside>
      </main>

      <footer style={{ textAlign: 'center', marginTop: 28, color: '#666' }}>
        <p style={{ margin: 0 }}>Copyright © 2026 ALX, All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;