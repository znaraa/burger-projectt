import React from 'react';
import { useNavigate } from 'react-router-dom';
import './control.css'; // Importing CSS for styling

function Buildcontrol(props) {
    const navigate = useNavigate();
    const handleOrder = () => {
        navigate("/ordered", {
            state: {
                orderData: {
                    meat: props.meat,
                    cheese: props.cheese,
                    lettuce: props.lettuce,
                    tomato: props.tomato,
                    totalPrice: props.calculatePrice(),
                },
            },
        });
    };

    return (
        <div className="constrols">
            <h2>Build Control</h2>

            <div className="control-row">
                <span className="ingredient-name">Meat:{props.meat}</span>
                <button onClick={props.addMeat} className="add-button">Add Meat</button>
                <button onClick={props.removeMeat} className="remove-button"
                disabled={props.meat===0}>Remove Meat</button>
            </div>
            <div className="control-row">
                <span className="ingredient-name">Cheese:{props.cheese}</span>
                <button onClick={props.addCheese} className="add-button">Add Cheese</button>
                <button onClick={props.removeCheese} className="remove-button"
                disabled={props.cheese===0}>Remove Cheese</button>
            </div>
            <div className="control-row">
                <span className="ingredient-name">Lettuce:{props.lettuce}</span>
                <button onClick={props.addLettuce} className="add-button">Add Lettuce</button>
                <button onClick={props.removeLettuce} className="remove-button"
                disabled={props.lettuce===0}>Remove Lettuce</button>
            </div>
            <div className="control-row">
                <span className="ingredient-name">Tomato:{props.tomato}</span>
                <button onClick={props.addTomato} className="add-button">Add Tomato</button>
                <button onClick={props.removeTomato} className="remove-button"
                disabled={props.tomato===0}>Remove Tomato</button>
            </div>
            <button className="order-button" onClick={handleOrder}> Order Now
                <span className="price">  ${props.calculatePrice()}</span>
            </button>
        </div>
    );
    }

export default Buildcontrol;
