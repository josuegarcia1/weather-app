import {createRoot} from 'react-dom/client';import App from './App';import './shared/styles/main.css';
for(const name of ['gesturestart','gesturechange','gestureend'])document.addEventListener(name,e=>{if(e.cancelable)e.preventDefault()},{passive:false,capture:true});
for(const name of ['touchstart','touchmove'] as const)document.addEventListener(name,e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false,capture:true});
createRoot(document.getElementById('root')!).render(<App/>);
