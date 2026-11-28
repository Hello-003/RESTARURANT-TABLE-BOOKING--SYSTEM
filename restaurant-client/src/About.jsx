import React from "react";

const About = () => {

  return (
    <section
      className="section about-section"
      id="about"
    >

      <div className="container">

        <div className="about-grid">

          {/* IMAGE */}

          <div className="about-image-wrapper">

            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80"
              alt="Restaurant interior"
              className="about-image"
            />

            <div className="experience-box">

              <strong>
                10+
              </strong>

              <span>
                Years of
                <br />
                Excellence
              </span>

            </div>

          </div>


          {/* CONTENT */}

          <div className="about-content">

            <div className="section-title left">

              <span>
                ABOUT DINEEASE
              </span>

              <h2>
                Making Every
                <br />
                Meal <strong>Memorable</strong>
              </h2>

            </div>


            <p>
              DineEase is a modern restaurant reservation
              platform designed to make dining easier and
              more enjoyable.
            </p>


            <p>
              From casual lunches to special celebrations,
              we help you discover great restaurants and
              reserve your table without the hassle.
            </p>


            <div className="about-features">

              <div>

                <i className="bi bi-check-circle-fill"></i>

                <span>
                  Easy Table Booking
                </span>

              </div>


              <div>

                <i className="bi bi-check-circle-fill"></i>

                <span>
                  Verified Restaurants
                </span>

              </div>


              <div>

                <i className="bi bi-check-circle-fill"></i>

                <span>
                  Quick Confirmation
                </span>

              </div>


              <div>

                <i className="bi bi-check-circle-fill"></i>

                <span>
                  Best Dining Experience
                </span>

              </div>

            </div>


            <div className="stats">

              <div>

                <strong>
                  100+
                </strong>

                <span>
                  Restaurants
                </span>

              </div>


              <div>

                <strong>
                  10K+
                </strong>

                <span>
                  Happy Guests
                </span>

              </div>


              <div>

                <strong>
                  4.9
                </strong>

                <span>
                  Average Rating
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default About;