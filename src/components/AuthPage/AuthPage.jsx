import './AuthStyle.css'
import  { useState } from 'react';
import logo from './svg/logo.svg'
import { Link } from 'react-router-dom';
        
const AuthPage = () => {
          const [formData, setFormData] = useState({
            name: '',
            phone: '',
            telegram: '',
            password: '',
            description: ''
          });
        
          const handleChange = (e) => {
            const { name, value } = e.target;
            setFormData(prev => ({
              ...prev,
              [name]: value
            }));
          };
        
          const handleSubmit = (e) => {
            e.preventDefault();
            // Здесь будет логика отправки данных
            console.log('Данные формы:', formData);
            alert('Регистрация выполнена!');
          };
        
          return (
            <div className="registration-container">
              <div className="registration-box">
        
                <div className="header-section">
                  <div ><img className='logo'g src={logo}/></div>
                  <div ><h1 className="logo-Name">DevCase</h1></div>
                </div>
        
              <div className="auth-switch">
                        <h2><Link to="/registration" className="auth-btn">Регистрация</Link></h2>
                        <span className='slash'>/</span>
                        <h2><Link to="/login" className="auth-btn active">Вход</Link></h2>
                      </div>
                
        
                <form className="registration-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Имя"
                      required
                    />
                  </div>
        
                  <div className="form-group">
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Пароль"
                      required
                    />
                  </div>
        
                  <button type="submit" className="submit-btn">
                    Войти
                  </button>
                </form>
              </div>
            </div>
          );
        };

        export default AuthPage;
        


