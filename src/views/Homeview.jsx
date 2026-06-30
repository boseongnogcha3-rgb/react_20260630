import React from 'react';
import Skip from '../componts/Skip';
import Header from '../componts/Header';
import Mine from '../componts/Mine';
import Intro from '../componts/Intro';
import Skill from '../componts/Skill';
import Site from '../componts/Site';
import Port from '../componts/Port';
import Contact from '../componts/Contact';
import Footer from '../componts/Footer';



const Homeview = () => {
  return (
    <>
    <Skip />
    <Header />
    <Mine>
      <Intro />
      <Skill />
      <Site />
      <Port />
      <Contact />
    </Mine>
    <Footer />
    </>
  )
}

export default Homeview
