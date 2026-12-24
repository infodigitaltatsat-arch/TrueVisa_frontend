import {Routes, Route} from 'react-router';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import About from '../pages/About';
import Services from '../pages/Services';
import FAQ from '../pages/FAQ';
import Contact from '../pages/Contact';

const AppRoutes = () =>{
    return(
        <Routes>
            <Route element={<MainLayout/>}>
                <Route index element={<Home/>}/>
                <Route path='about' element={<About/>}/>
                <Route path='services' element={<Services/>}/>
                <Route path='faq' element={<FAQ/>}/>
                <Route path='contact' element={<Contact/>}/>
            </Route>
        </Routes>
    );
  
};

export default AppRoutes;