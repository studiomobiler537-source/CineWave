import {useEffect,useState} from 'react';
import {Download,Share, X} from 'lucide-react';

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{outcome:'accepted'|'dismissed';platform:string}>;
};

function isIos() {
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent);
}

export default function InstallPrompt() {
  const [installEvent,setInstallEvent]=useState<InstallPromptEvent|null>(null);
  const [helpOpen,setHelpOpen]=useState(false);
  const [installed,setInstalled]=useState(
    window.matchMedia('(display-mode: standalone)').matches || Boolean((navigator as Navigator & {standalone?:boolean}).standalone)
  );

  useEffect(()=>{
    const onPrompt=(event:Event)=>{
      event.preventDefault();
      setInstallEvent(event as InstallPromptEvent);
    };
    const onInstalled=()=>{
      setInstalled(true);
      setInstallEvent(null);
      setHelpOpen(false);
    };
    window.addEventListener('beforeinstallprompt',onPrompt);
    window.addEventListener('appinstalled',onInstalled);
    return ()=>{
      window.removeEventListener('beforeinstallprompt',onPrompt);
      window.removeEventListener('appinstalled',onInstalled);
    };
  },[]);

  async function install(){
    if(installEvent){
      await installEvent.prompt();
      const choice=await installEvent.userChoice;
      if(choice.outcome==='accepted') setInstalled(true);
      setInstallEvent(null);
      return;
    }
    setHelpOpen(true);
  }

  if(installed) return null;

  return <>
    <button className="installAppButton" onClick={install}>
      <Download size={17}/> Instalar CineWave
    </button>
    {helpOpen&&<div className="installHelpBackdrop" onClick={()=>setHelpOpen(false)}>
      <section className="installHelp" onClick={event=>event.stopPropagation()} role="dialog" aria-modal="true" aria-label="Como instalar o CineWave">
        <button className="installHelpClose" onClick={()=>setHelpOpen(false)} aria-label="Fechar"><X size={18}/></button>
        <div className="installHelpIcon"><Download size={25}/></div>
        <h2>Instalar CineWave</h2>
        {isIos()?<>
          <p>No Safari, toque em <Share size={15} className="inlineInstallIcon"/> <b>Compartilhar</b> e escolha <b>Adicionar à Tela de Início</b>.</p>
        </>:<>
          <p>Abra o menu do navegador <b>(⋮)</b> e escolha <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.</p>
          <p>Se essa opção ainda não aparecer, confirme que o site está publicado em HTTPS e tente novamente pelo Chrome.</p>
        </>}
        <button className="primary installHelpOk" onClick={()=>setHelpOpen(false)}>Entendi</button>
      </section>
    </div>}
  </>;
}