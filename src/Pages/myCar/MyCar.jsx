import React, { useState } from 'react';
import CarTable from './CarTable';
import { useLoaderData } from 'react-router';

const MyCar = () => {
    const myCars = useLoaderData();

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">My Cars</h1>
            <CarTable myCars={myCars}></CarTable>
        </div>
    );
};

export default MyCar;