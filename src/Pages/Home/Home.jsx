import React from 'react';
import Banner from './Banner';
import WhyChooseUs from './WhyChooseUs';
import RecentListing from './RecentListing';
import FAQ from './Faq';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <WhyChooseUs></WhyChooseUs>
            <RecentListing></RecentListing>
            <FAQ></FAQ>
        </div>
    );
};

export default Home;