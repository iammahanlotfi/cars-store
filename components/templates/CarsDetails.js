import React from 'react'
import styles from "./CarsDetails.module.css" ; 
import Company from '../icons/Company';
import Model from '../icons/Model';
import Calender from '../icons/Calender';
import Road from '../icons/Road';
import Location from '../icons/Location';
import Money from '../icons/Money';

function CarsDetails({ data }) {
    const {id , name , model , year , distance , location , image , price, description } = data ; 
  return (
    <div className={styles.container} > 
        <img src={image} className={styles.image} />
        <h3 className={styles.header} >{name} {model}</h3>
        
        <div className={styles.details} >

            <div>
                <Company/>
                <p>Company</p>
                <span>{name}</span>
            </div>

            <div>
                <Model/>
                <p>Model</p>
                <span>{model}</span>
            </div>

            <div>
                <Calender/>
                <p>first registration</p>
                <span>{year}</span>
            </div>

            <div>
                <Road/>
                <p>kms driven</p>
                <span>{distance}</span>
            </div>

        </div>
        <div className={styles.details} >
            <div>
                <Location/>
                <p>location</p>
                <span>{location}</span>
            </div>
        </div>
        <div className={styles.details} >
            <p className={styles.descriptionTitle} >Extra Information</p>
            <p className={styles.descriptionText} >{description}</p>
        </div>
        <div className={styles.details} >
            <div className={styles.price} >
                <Money/>
                <p>Price: </p>
                <span>{price}</span>
        
            </div>
        </div>
        <button className={styles.button}>Buy</button>
    </div>
  )
}

export default CarsDetails