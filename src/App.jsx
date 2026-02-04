import React from 'react'
import logo from './assets/Link.png'
import main1 from './assets/main1.png'
import main2 from './assets/main2.png'
import main3 from './assets/main3.png'
import main4 from './assets/main4.png'
import main5 from './assets/main5.png'
import arb from './assets/50Bb.png'
import arbb from './assets/T35.png'
import hero from './assets/bg.png'
import bt from './assets/50bt.png'
import sc1 from "./assets/sc1.png";
import sc2 from "./assets/sc2.png";
import sc3 from "./assets/sc3.png";
import sc4 from "./assets/sc4.png";
import Bb from './assets/50B.png'
import './App.css'

function App() {
  return (
    <>
      <header className='header'>
        <div className='container'>
          <div className='header-container'>
            <div className='header-logo-box'>
              <img src={logo} alt="logo" />

            </div>
            <a className='header-link1' href="#">Каталог</a>
            <ul className='header-list'>
              <li><a className='header-link' href="#">🔍</a></li>
              <li><a className='header-link' href="#">🛒</a></li>
              <button className='header-btn'><a className='header-link' href="#">Отдел продаж</a></button>
            </ul>
          </div>
        </div>
      </header>
      <section className='hero'>
        <div className='container'>
          <div className='hero-container'>
            <ul className='hero-list'>
              <li className='hero-item'>
                <h1 className='hero-title'>Поломоечные машины</h1>
                <p className='hero-text'>Более 60 моделей в каталоге: Comac, Clemar, Tvx</p>
                <button className='hero-btn'><a className='hero-link' href="#">В каталог</a></button>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <main className='main'>
        <div className='container'>
          <div className='main-container'>
            <h2 className='main-title-name'>Категории</h2>
            <marquee>
              <ul className='main-list'>
                <li className='main-item'>
                  <img src={main1} alt="" />
                  <p className='main-text'>Бумажная продукция</p>
                </li>
                <li className='main-item'>
                  <img src={main2} alt="" />
                  <p className='main-text'>Бумажная продукция</p>
                </li>
                <li className='main-item'>
                  <img src={main3} alt="" />
                  <p className='main-text'>Бумажная продукция</p>
                </li>
                <li className='main-item'>
                  <img src={main4} alt="" />
                  <p className='main-text'>Бумажная продукция</p>
                </li>
                <li className='main-item'>
                  <img src={main5} alt="" />
                  <p className='main-text'>Бумажная продукция</p>
                </li>
              </ul>
            </marquee>
          </div>
        </div>
      </main>
      <article className='article'>
        <div className='container'>
          <div className='article-container'>
            <h3 className='article-title-name'>Поломоечные машины</h3>
            <marquee >
              <ul className='article-list'>
                <li className='article-item'>
                  <img src={arb} alt="" />
                  <p className='article-text'>Бумажная продукция</p>
                  <button className='article-btn'>
                    <a href="#">Подробнее</a>
                  </button>
                </li>

                <li className='article-item'>
                  <img src={arbb} alt="" />
                  <p className='article-text'>Бумажная продукция</p>
                  <button className='article-btn'>
                    <a href="#">Подробнее</a>
                  </button>
                </li>

                <li className='article-item'>
                  <img src={bt} alt="" />
                  <p className='article-text'>Бумажная продукция</p>
                  <button className='article-btn'>
                    <a href="#">Подробнее</a>
                  </button>
                </li>

                <li className='article-item'>
                  <img src={Bb} alt="" />
                  <p className='article-text'>Бумажная продукция</p>
                  <button className='article-btn'>
                    <a href="#">Подробнее</a>
                  </button>
                </li>
              </ul>
            </marquee>
          </div>
        </div>
      </article>
      <section className='section'>
        <div className='container'>
          <div className='section-container'>
            <marquee >
              <ul className='section-list'>
                <li className='section-item'>
                  <img src={sc1} alt="" />
                  <p className='section-text'>Бумажная продукция</p>
                  <button className='section-btn'>
                    <a href="#">Подробнее</a>
                  </button>
                </li>

                <li className='section-item'>
                  <img src={sc2} alt="" />
                  <p className='section-text'>Бумажная продукция</p>
                  <button className='section-btn'>
                    <a href="#">Подробнее</a>
                  </button>
                </li>

                <li className='section-item'>
                  <img src={sc3} alt="" />
                  <p className='section-text'>Бумажная продукция</p>
                  <button className='section-btn'>
                    <a href="#">Подробнее</a>
                  </button>
                </li>

                <li className='section-item'>
                  <img src={sc4} alt="" />
                  <p className='section-text'>Бумажная продукция</p>
                  <button className='section-btn'>
                    <a href="#">Подробнее</a>
                  </button>
                </li>
              </ul>
            </marquee>
          </div>
        </div>
      </section>
      <section class="info-section">
        <div class="container">
          <div class="info-bar">

            <div class="item secure">
              <h4>Безопасная оплата</h4>
              <p>100% безопасная оплата</p>
            </div>

            <div class="item refund">
              <h4>Возврат в течение 30 дней</h4>
              <p>Если у товара есть проблемы</p>
            </div>

            <div class="item delivery">
              <h4>Бесплатная доставка</h4>
              <p>Для всех заказов</p>
            </div>

            <div class="item support">
              <h4>Поддержка 24/7</h4>
              <p>Круглосуточная поддержка</p>
            </div>

          </div>
        </div>
      </section>
      <footer className="footer">
        <div className="container footer-inner">

          {/* LEFT */}
          <div className="footer-brand">
            {/* LOGO – o‘zing chaqirasan */}
            <div className="logo">
              <div className="logo">
                <img src={logo} alt="Clemar" />
              </div>

            </div>

            <p>
              Clemar – Представляем лучшие мировые бренды в Узбекистане
            </p>
          </div>

          {/* CENTER */}
          <div className="footer-links">
            <a href="#">My Account</a>
            <a href="#">My Wishlist</a>
            <a href="#">My Cart</a>
            <a href="#">Sign In</a>
            <a href="#">Check Out</a>
          </div>

          {/* RIGHT */}
          <div className="footer-contact">
            <p>Phone: (+63) 555 1212</p>
            <p>Fax: (+63) 555 0100</p>

            <address>
              New York,<br />
              96th Street, NY 10129
            </address>
          </div>

        </div>
      </footer>


    </>
  )
}

export default App