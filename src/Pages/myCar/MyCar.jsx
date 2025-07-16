import React, { useState } from 'react';
import CarTable from './CarTable';
import { useLoaderData } from 'react-router';
import UpdateModal from './UpdateModal';

const MyCar = () => {
    const myCars = useLoaderData();
    const [cars, setCars] = useState(myCars);
    const [selectedCar, setSelectedCar] = useState(null);

    const handleEdit = (car) => {
        setSelectedCar(car);
    };

    const handleCloseModal = () => {
        setSelectedCar(null);
    };

    const handleDelete = (car) => {
        const confirmed = window.confirm(`Delete car: ${car.model}?`);
        if (confirmed) {
            setCars((prev) => prev.filter((c) => c.id !== car.id));
        }
    };

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">My Cars</h1>
            <CarTable cars={cars} onEdit={handleEdit} onDelete={handleDelete} />
            {
                selectedCar && <UpdateModal car={selectedCar} onClose={handleCloseModal}></UpdateModal>
            }
        </div>
    );
};

export default MyCar;