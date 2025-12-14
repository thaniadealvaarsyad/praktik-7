import React from 'react';
import BasicFetchingDemo from './components/BasicFetchingDemo';
import AdvancedFetchingDemo from './components/AdvancedFetchingDemo';
import CRUDOperationsDemo from './components/CRUDOperationsDemo';
import './App.css';

function App() {
    return (
        <div className="App">
            <h1>Praktik Data Fetching dan Axios - Pertemuan 7</h1>

            <BasicFetchingDemo />
            <AdvancedFetchingDemo />
            <CRUDOperationsDemo />
        </div>
    );
}

export default App;