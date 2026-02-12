import React, { useState } from 'react';
import MedicineGrid from './components/MedicineGrid';
import AddMedicineForm from './components/AddMedicineForm';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
    const [refreshGrid, setRefreshGrid] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState('inventory');

    const handleMedicineAdded = () => {
        setRefreshGrid(prev => prev + 1);
        // Switch to inventory tab after adding
        setActiveTab('inventory');
    };

    const handleSearch = (term) => {
        setSearchTerm(term);
    };

    return (
        <div className="app">
            <header className="app-header">
                <h1>🏥 ABC Pharmacy Management System</h1>
            </header>

            <div className="app-content">
                <div className="tab-navigation">
                    <button 
                        className={`tab-button ${activeTab === 'inventory' ? 'active' : ''}`}
                        onClick={() => setActiveTab('inventory')}
                    >
                        📋 Medicine Inventory
                    </button>
                    <button 
                        className={`tab-button ${activeTab === 'add' ? 'active' : ''}`}
                        onClick={() => setActiveTab('add')}
                    >
                        ➕ Add New Medicine
                    </button>
                </div>

                {activeTab === 'inventory' && (
                    <div className="tab-content">
                        <SearchBar onSearch={handleSearch} />
                        <MedicineGrid 
                            refreshTrigger={refreshGrid} 
                            searchTerm={searchTerm}
                        />
                    </div>
                )}

                {activeTab === 'add' && (
                    <div className="tab-content">
                        <AddMedicineForm onMedicineAdded={handleMedicineAdded} />
                    </div>
                )}
            </div>

            <footer className="app-footer">
                <p>© 2024 ABC Pharmacy. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default App;