import React, { useState } from 'react';
import CarTable from './CarTable';
import { useLoaderData } from 'react-router';

const MyCar = () => {
    const myCars = useLoaderData();

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold text-primary my-3 font-heading">My Cars</h1>
            <CarTable myCars={myCars}></CarTable>
        </div>
    );
};

export default MyCar;