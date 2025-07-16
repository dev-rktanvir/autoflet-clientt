import React from 'react';
import Banner from './Banner';
import WhyChooseUs from './WhyChooseUs';
import RecentListing from './RecentListing';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <WhyChooseUs></WhyChooseUs>
            <RecentListing></RecentListing>
        </div>
    );
};

export default Home;