import './App.css';

import LibraryMain from './components/LibraryMain';
import LibraryLogin from './components/LibraryLogin';
import Office from './components/Office';

import { Routes, Route } from 'react-router';

function App() {
    return (
        <div>
            <Routes>
                <Route path="/" element={<LibraryLogin />} />
                <Route path="/office" element={<Office />} />
                <Route path="/main" element={<LibraryMain />} />
            </Routes>
        </div>
    );
}

export default App;