// import React, { useEffect, useState } from 'react';
// import './App.css';

// const App = () => {
//   const [searchType, setSearchType] = useState('ingredient');
//   const [searchValue, setSearchValue] = useState('');
//   const [recipes, setRecipes] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [areas, setAreas] = useState([]);
//   const [ingredients, setIngredients] = useState([]);
//   const [modal, setModal] = useState(null);

//   useEffect(() => {
//     fetch('https://www.themealdb.com/api/json/v1/1/list.php?c=list')
//       .then(res => res.json())
//       .then(data => setCategories(data.meals || []));

//     fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list')
//       .then(res => res.json())
//       .then(data => setAreas(data.meals || []));

//     fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list')
//       .then(res => res.json())
//       .then(data => setIngredients(data.meals || []));
//   }, []);

//   const submitHandler = async (e) => {
//     e.preventDefault();
//     let url = '';

//     if (searchType === 'category') {
//       url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${searchValue}`;
//     } else if (searchType === 'area') {
//       url = `https://www.themealdb.com/api/json/v1/1/filter.php?a=${searchValue}`;
//     } else {
//       url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${searchValue}`;
//     }

//     try {
//       const res = await fetch(url);
//       const data = await res.json();
//       setRecipes((data.meals || []).slice(0, 10));
//     } catch (err) {
//       console.error('Fetch error:', err);
//       setRecipes([]);
//     }
//   };

//   const closeModal = (e) => {
//     if (e.target.className === 'modal-overlay') {
//       setModal(null);
//     }
//   };

//   return (
//     <div className="app-root">
//       <nav className="navbar">
//         <div className="logo">🍽️ Foodie</div>
//         <ul className="nav-links">
//           <li><a href="#home">Home</a></li>
//           <li><a href="#explore">Explore</a></li>
//         </ul>
//         <div className="auth-buttons">
//           <button className="login" onClick={() => setModal('login')}>Login</button>
//           <button className="signup" onClick={() => setModal('signup')}>Sign Up</button>
//         </div>
//       </nav>

//       <div id="home" className="app-container">
//         <h2 className="section-title">🍲 Food Recipe Explorer</h2>

//         <form onSubmit={submitHandler} className="search-form">
//           <div className="form-row">
//             <label>Search by:</label>
//             <select
//               value={searchType}
//               onChange={(e) => {
//                 setSearchType(e.target.value);
//                 setSearchValue('');
//               }}
//             >
//               <option value="ingredient">Ingredient</option>
//               <option value="category">Category</option>
//               <option value="area">Area</option>
//             </select>
//           </div>

//           <div className="form-row">
//             {searchType === 'ingredient' && (
//               <select value={searchValue} onChange={(e) => setSearchValue(e.target.value)}>
//                 <option value="">-- Select Ingredient --</option>
//                 {ingredients.map((ing, idx) => (
//                   <option key={idx} value={ing.strIngredient}>{ing.strIngredient}</option>
//                 ))}
//               </select>
//             )}
//             {searchType === 'category' && (
//               <select value={searchValue} onChange={(e) => setSearchValue(e.target.value)}>
//                 <option value="">-- Select Category --</option>
//                 {categories.map((cat, idx) => (
//                   <option key={idx} value={cat.strCategory}>{cat.strCategory}</option>
//                 ))}
//               </select>
//             )}
//             {searchType === 'area' && (
//               <select value={searchValue} onChange={(e) => setSearchValue(e.target.value)}>
//                 <option value="">-- Select Area --</option>
//                 {areas.map((area, idx) => (
//                   <option key={idx} value={area.strArea}>{area.strArea}</option>
//                 ))}
//               </select>
//             )}
//           </div>

//           <input type="submit" value="Search" className="search-button" />
//         </form>
//       </div>

//       <div id="explore" className="explore-section">
//         <h3 className="section-title">Explore Recipes</h3>
//         {recipes.length > 0 ? (
//           <div className="recipe-grid">
//             {recipes.map((meal) => (
//               <div key={meal.idMeal} className="recipe-card">
//                 <img src={meal.strMealThumb} alt={meal.strMeal} />
//                 <div className="recipe-details">
//                   <div className="recipe-title">{meal.strMeal}</div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p>No recipes found.</p>
//         )}
//       </div>

//       {modal && (
//         <div className="modal-overlay" onClick={closeModal}>
//           <div className="modal-content">
//             <button className="modal-close" onClick={() => setModal(null)}>&times;</button>

//             {modal === 'login' && (
//               <>
//                 <h2>Login</h2>
//                 <form onSubmit={(e) => { e.preventDefault(); alert('Login submitted!'); setModal(null); }}>
//                   <input type="email" placeholder="Email" required />
//                   <input type="password" placeholder="Password" required />
//                   <div className="forgot-password">
//                     <a href="#" onClick={(e) => { e.preventDefault(); setModal('forgot'); }}>Forgot Password?</a>
//                   </div>
//                   <button type="submit">Login</button>
//                 </form>
//               </>
//             )}

//             {modal === 'signup' && (
//               <>
//                 <h2>Sign Up</h2>
//                 <form onSubmit={(e) => { e.preventDefault(); alert('Sign Up submitted!'); setModal(null); }}>
//                   <input type="text" placeholder="Full Name" required />
//                   <input type="email" placeholder="Email" required />
//                   <input type="password" placeholder="Password" required />
//                   <button type="submit">Sign Up</button>
//                 </form>
//               </>
//             )}

//             {modal === 'forgot' && (
//               <>
//                 <h2>Reset Password</h2>
//                 <form onSubmit={(e) => { e.preventDefault(); alert('Password changed successfully.'); setModal(null); }}>
//                   <input type="email" placeholder="Email" required />
//                   <input type="password" placeholder="New Password" required />
//                   <input type="password" placeholder="Confirm Password" required />
//                   <button type="submit">Submit</button>
//                 </form>
//               </>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default App;
//  import React, { useEffect, useState } from 'react';
// import './App.css';

// const App = () => {
//   const [searchType, setSearchType] = useState('ingredient');
//   const [searchValue, setSearchValue] = useState('');
//   const [recipes, setRecipes] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [areas, setAreas] = useState([]);
//   const [ingredients, setIngredients] = useState([]);
//   const [modal, setModal] = useState(null);

//   useEffect(() => {
//     fetch('https://www.themealdb.com/api/json/v1/1/list.php?c=list')
//       .then(res => res.json())
//       .then(data => setCategories(data.meals || []));

//     fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list')
//       .then(res => res.json())
//       .then(data => setAreas(data.meals || []));

//     fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list')
//       .then(res => res.json())
//       .then(data => setIngredients(data.meals || []));
//   }, []);

//   const submitHandler = async (e) => {
//     e.preventDefault();
//     let url = '';

//     if (searchType === 'category') {
//       url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${searchValue}`;
//     } else if (searchType === 'area') {
//       url = `https://www.themealdb.com/api/json/v1/1/filter.php?a=${searchValue}`;
//     } else {
//       url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${searchValue}`;
//     }

//     try {
//       const res = await fetch(url);
//       const data = await res.json();
//       setRecipes((data.meals || []).slice(0, 10));
//     } catch (err) {
//       console.error('Fetch error:', err);
//       setRecipes([]);
//     }
//   };

//   const closeModal = (e) => {
//     if (e.target.className === 'modal-overlay') {
//       setModal(null);
//     }
//   };

//   return (
//     <div>
//       <nav className="navbar">
//         <div className="logo">🍽️ Foodie</div>
//         <div className="navbar-center">
//           <a href="#home">Home</a>
//           <a href="#explore">Explore</a>
//         </div>
//         <div className="auth-buttons">
//           <button className="login" onClick={() => setModal('login')}>Login</button>
//           <button className="signup" onClick={() => setModal('signup')}>Sign Up</button>
//         </div>
//       </nav>

//       <div id="home" className="app-container">
//         <h4 className="page-heading">🍲 Food Recipe Explorer</h4>

//         <form onSubmit={submitHandler} className="search-form">
//           <div className="form-row">
//             <label>Search by:</label>
//             <select
//               value={searchType}
//               onChange={(e) => {
//                 setSearchType(e.target.value);
//                 setSearchValue('');
//               }}
//             >
//               <option value="ingredient">Ingredient</option>
//               <option value="category">Category</option>
//               <option value="area">Area</option>
//             </select>
//           </div>

//           <div className="form-row">
//             {searchType === 'ingredient' && (
//               <select value={searchValue} onChange={(e) => setSearchValue(e.target.value)}>
//                 <option value="">-- Select Ingredient --</option>
//                 {ingredients.map((ing, idx) => (
//                   <option key={idx} value={ing.strIngredient}>{ing.strIngredient}</option>
//                 ))}
//               </select>
//             )}
//             {searchType === 'category' && (
//               <select value={searchValue} onChange={(e) => setSearchValue(e.target.value)}>
//                 <option value="">-- Select Category --</option>
//                 {categories.map((cat, idx) => (
//                   <option key={idx} value={cat.strCategory}>{cat.strCategory}</option>
//                 ))}
//               </select>
//             )}
//             {searchType === 'area' && (
//               <select value={searchValue} onChange={(e) => setSearchValue(e.target.value)}>
//                 <option value="">-- Select Area --</option>
//                 {areas.map((area, idx) => (
//                   <option key={idx} value={area.strArea}>{area.strArea}</option>
//                 ))}
//               </select>
//             )}
//           </div>

//           <button type="submit" className="search-button">Search</button>
//         </form>
//       </div>

//       <div id="explore" className="explore-section">
//         <h2>Explore Recipes</h2>
//         {recipes.length > 0 ? (
//           <div className="recipe-grid">
//             {recipes.map((meal) => (
//               <div key={meal.idMeal} className="recipe-card">
//                 <img src={meal.strMealThumb} alt={meal.strMeal} />
//                 <div className="recipe-name">{meal.strMeal}</div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p>No recipes found.</p>
//         )}
//       </div>

//       {modal && (
//         <div className="modal-overlay" onClick={closeModal}>
//           <div className="modal-content">
//             <button className="modal-close" onClick={() => setModal(null)}>&times;</button>

//             {modal === 'login' && (
//               <>
//                 <h2>Login</h2>
//                 <form onSubmit={(e) => { e.preventDefault(); alert('Login submitted!'); setModal(null); }}>
//                   <input type="email" placeholder="Email" required />
//                   <input type="password" placeholder="Password" required />
//                   <div className="forgot-password">
//                     <a href="#" onClick={(e) => { e.preventDefault(); setModal('forgot'); }}>Forgot Password?</a>
//                   </div>
//                   <button type="submit">Login</button>
//                 </form>
//               </>
//             )}

//             {modal === 'signup' && (
//               <>
//                 <h2>Sign Up</h2>
//                 <form onSubmit={(e) => { e.preventDefault(); alert('Sign Up submitted!'); setModal(null); }}>
//                   <input type="text" placeholder="Full Name" required />
//                   <input type="email" placeholder="Email" required />
//                   <input type="password" placeholder="Password" required />
//                   <button type="submit">Sign Up</button>
//                 </form>
//               </>
//             )}

//             {modal === 'forgot' && (
//               <>
//                 <h2>Reset Password</h2>
//                 <form onSubmit={(e) => { e.preventDefault(); alert('Password changed successfully.'); setModal(null); }}>
//                   <input type="email" placeholder="Email" required />
//                   <input type="password" placeholder="New Password" required />
//                   <input type="password" placeholder="Confirm Password" required />
//                   <button type="submit">Submit</button>
//                 </form>
//               </>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default App;

// import React, { useEffect, useState } from 'react';
// import './App.css';

// const App = () => {
//   const [searchType, setSearchType] = useState('ingredient');
//   const [searchValue, setSearchValue] = useState('');
//   const [recipes, setRecipes] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [areas, setAreas] = useState([]);
//   const [ingredients, setIngredients] = useState([]);
//   const [modal, setModal] = useState(null);

//   useEffect(() => {
//     fetch('https://www.themealdb.com/api/json/v1/1/list.php?c=list')
//       .then(res => res.json())
//       .then(data => setCategories(data.meals || []));

//     fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list')
//       .then(res => res.json())
//       .then(data => setAreas(data.meals || []));

//     fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list')
//       .then(res => res.json())
//       .then(data => setIngredients(data.meals || []));
//   }, []);

//   const submitHandler = async (e) => {
//     e.preventDefault();
//     let url = '';

//     if (searchType === 'category') {
//       url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${searchValue}`;
//     } else if (searchType === 'area') {
//       url = `https://www.themealdb.com/api/json/v1/1/filter.php?a=${searchValue}`;
//     } else {
//       url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${searchValue}`;
//     }

//     try {
//       const res = await fetch(url);
//       const data = await res.json();
//       setRecipes((data.meals || []).slice(0, 10));
//     } catch (err) {
//       console.error('Fetch error:', err);
//       setRecipes([]);
//     }
//   };

//   const closeModal = (e) => {
//     if (e.target.className === 'modal-overlay') {
//       setModal(null);
//     }
//   };

//   return (
//     <div>
//       <nav className="navbar">
//         <div className="logo">🍽️ Foodie</div>
//         <div className="navbar-center">
//           <a href="#home">Home</a>
//           <a href="#explore">Explore</a>
//         </div>
//         <div className="auth-buttons">
//           <button className="login" onClick={() => setModal('login')}>Login</button>
//           <button className="signup" onClick={() => setModal('signup')}>Sign Up</button>
//         </div>
//       </nav>

//       <div id="home" className="app-container">
//         <h4 className="page-heading">🍲 Food Recipe Explorer</h4>

//         <form onSubmit={submitHandler} className="search-form">
//           <div className="form-row">
//             <label>Search by:</label>
//             <select
//               value={searchType}
//               onChange={(e) => {
//                 setSearchType(e.target.value);
//                 setSearchValue('');
//               }}
//             >
//               <option value="ingredient">Ingredient</option>
//               <option value="category">Category</option>
//               <option value="area">Area</option>
//             </select>
//           </div>

//           <div className="form-row">
//             {searchType === 'ingredient' && (
//               <select value={searchValue} onChange={(e) => setSearchValue(e.target.value)}>
//                 <option value="">-- Select Ingredient --</option>
//                 {ingredients.map((ing, idx) => (
//                   <option key={idx} value={ing.strIngredient}>{ing.strIngredient}</option>
//                 ))}
//               </select>
//             )}
//             {searchType === 'category' && (
//               <select value={searchValue} onChange={(e) => setSearchValue(e.target.value)}>
//                 <option value="">-- Select Category --</option>
//                 {categories.map((cat, idx) => (
//                   <option key={idx} value={cat.strCategory}>{cat.strCategory}</option>
//                 ))}
//               </select>
//             )}
//             {searchType === 'area' && (
//               <select value={searchValue} onChange={(e) => setSearchValue(e.target.value)}>
//                 <option value="">-- Select Area --</option>
//                 {areas.map((area, idx) => (
//                   <option key={idx} value={area.strArea}>{area.strArea}</option>
//                 ))}
//               </select>
//             )}
//           </div>

//           <button type="submit" className="search-button">Search</button>
//         </form>
//       </div>

//     <div id="explore" className="explore-section">
//   <h2>Explore Recipes</h2>
//   {recipes.length > 0 ? (
//     <div className="recipe-grid">
//       {recipes.map((meal) => (
//         <div key={meal.idMeal} className="recipe-card">
//           <img src={meal.strMealThumb} alt={meal.strMeal} />
//           <div className="recipe-name">{meal.strMeal}</div>
//         </div>
//       ))}
//     </div>
//   ) : (
//     <p>No recipes found.</p>
//   )}
// </div>



//       {modal && (
//         <div className="modal-overlay" onClick={closeModal}>
//           <div className="modal-content">
//             <button className="modal-close" onClick={() => setModal(null)}>&times;</button>

//             {modal === 'login' && (
//               <>
//                 <h2>Login</h2>
//                 <form onSubmit={(e) => { e.preventDefault(); alert('Login submitted!'); setModal(null); }}>
//                   <input type="email" placeholder="Email" required />
//                   <input type="password" placeholder="Password" required />
//                   <div className="forgot-password">
//                     <a href="#" onClick={(e) => { e.preventDefault(); setModal('forgot'); }}>Forgot Password?</a>
//                   </div>
//                   <button type="submit">Login</button>
//                 </form>
//               </>
//             )}

//             {modal === 'signup' && (
//               <>
//                 <h2>Sign Up</h2>
//                 <form onSubmit={(e) => { e.preventDefault(); alert('Sign Up submitted!'); setModal(null); }}>
//                   <input type="text" placeholder="Full Name" required />
//                   <input type="email" placeholder="Email" required />
//                   <input type="password" placeholder="Password" required />
//                   <button type="submit">Sign Up</button>
//                 </form>
//               </>
//             )}

//             {modal === 'forgot' && (
//               <>
//                 <h2>Reset Password</h2>
//                 <form onSubmit={(e) => { e.preventDefault(); alert('Password changed successfully.'); setModal(null); }}>
//                   <input type="email" placeholder="Email" required />
//                   <input type="password" placeholder="New Password" required />
//                   <input type="password" placeholder="Confirm Password" required />
//                   <button type="submit">Submit</button>
//                 </form>
//               </>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default App;
import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Login from './Login';
import ForgotPassword from './ForgotPassword';
import Signup from './Signup';

const Home = () => {
  const [searchType, setSearchType] = useState('ingredient');
  const [searchValue, setSearchValue] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [areas, setAreas] = useState([]);
  const [ingredients, setIngredients] = useState([]);

  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/list.php?c=list')
      .then(res => res.json())
      .then(data => setCategories(data.meals || []));

    fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list')
      .then(res => res.json())
      .then(data => setAreas(data.meals || []));

    fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list')
      .then(res => res.json())
      .then(data => setIngredients(data.meals || []));
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();
    let url = '';

    if (searchType === 'category') {
      url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${searchValue}`;
    } else if (searchType === 'area') {
      url = `https://www.themealdb.com/api/json/v1/1/filter.php?a=${searchValue}`;
    } else {
      url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${searchValue}`;
    }

    try {
      const res = await fetch(url);
      const data = await res.json();
      setRecipes((data.meals || []).slice(0, 10));
    } catch (err) {
      console.error('Fetch error:', err);
      setRecipes([]);
    }
  };

  return (
    <>
      {/* Blurred background */}
      <div className="app-background"></div>
      <div className="app-overlay"></div>

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">🍽️ Foodie</div>
        <div className="navbar-center">
          <a href="#home">Home</a>
          <a href="#explore">Explore</a>
        </div>
        <div className="auth-buttons">
          <Link to="/login" className="login">Login</Link>
          <Link to="/signup" className="signup">Sign Up</Link>
        </div>
      </nav>

      {/* Home Section */}
      <div id="home" className="app-container">
        <h4 className="page-heading"> Food Recipe Explorer</h4>

        <form onSubmit={submitHandler} className="search-form">
          <div className="form-row">
            <label>Search by:</label>
            <select
              value={searchType}
              onChange={(e) => {
                setSearchType(e.target.value);
                setSearchValue('');
              }}
            >
              <option value="ingredient">Ingredient</option>
              <option value="category">Category</option>
              <option value="area">Area</option>
            </select>
          </div>

          <div className="form-row">
            {searchType === 'ingredient' && (
              <select value={searchValue} onChange={(e) => setSearchValue(e.target.value)}>
                <option value="">-- Select Ingredient --</option>
                {ingredients.map((ing, idx) => (
                  <option key={idx} value={ing.strIngredient}>{ing.strIngredient}</option>
                ))}
              </select>
            )}
            {searchType === 'category' && (
              <select value={searchValue} onChange={(e) => setSearchValue(e.target.value)}>
                <option value="">-- Select Category --</option>
                {categories.map((cat, idx) => (
                  <option key={idx} value={cat.strCategory}>{cat.strCategory}</option>
                ))}
              </select>
            )}
            {searchType === 'area' && (
              <select value={searchValue} onChange={(e) => setSearchValue(e.target.value)}>
                <option value="">-- Select Area --</option>
                {areas.map((area, idx) => (
                  <option key={idx} value={area.strArea}>{area.strArea}</option>
                ))}
              </select>
            )}
          </div>

          <button type="submit" className="search-button">Search</button>
        </form>
      </div>

      {/* Explore Section */}
      <div id="explore" className="explore-section">
        <h2>Explore Recipes</h2>
        {recipes.length > 0 ? (
          <div className="recipe-grid">
            {recipes.map((meal) => (
              <div key={meal.idMeal} className="recipe-card">
                <img src={meal.strMealThumb} alt={meal.strMeal} />
                <div className="recipe-name">{meal.strMeal}</div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: "#fff", textAlign: "center" }}>No recipes found.</p>
        )}
      </div>
    </>
  );
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}
