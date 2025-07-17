import React from 'react';
import Banner from './Banner';
import WhyChooseUs from './WhyChooseUs';
import RecentListing from './RecentListing';
import FAQ from './Faq';
import Offer from './Offer';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <WhyChooseUs></WhyChooseUs>
            <RecentListing></RecentListing>
            <FAQ></FAQ>
            <Offer></Offer>
        </div>
    );
};

export default Home;