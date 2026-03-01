import { useState, useEffect, useRef } from 'react';

const services = [
  { icon: '🔨', title: 'Общестроительные работы', items: [
    { name: 'Демонтажные работы', desc: 'Полный демонтаж перегородок, старых покрытий, сантехники и электроустановок с вывозом мусора' },
    { name: 'Черновые строительные работы', desc: 'Выравнивание стен и потолков, стяжка полов, гидроизоляция, устройство утепления' },
    { name: 'Возведение перегородок и облицовка', desc: 'Каркасные/кирпичные перегородки, монтаж гипсокартона, блоков, облицовочные работы' }
  ]},
  { icon: '🎨', title: 'Отделочные работы', items: [
    { name: 'Финишная отделка «под ключ»', desc: 'Шпаклёвка, покраска, поклейка обоев, декоративные штукатурки, монтаж плинтусов' },
    { name: 'Капитальный ремонт интерьера', desc: 'Полный комплекс: демонтаж, черновые и финишные работы, замена инженерии' },
    { name: 'Косметический ремонт', desc: 'Локальная реставрация поверхностей, покраска, замена напольных покрытий' }
  ]},
  { icon: '🏗', title: 'Полы и покрытия', items: [
    { name: 'Устройство стяжки и наливных полов', desc: 'Цементная и самовыравнивающаяся стяжка с армированием и гидроизоляцией' },
    { name: 'Монтаж паркета, ламината, плитки', desc: 'Подготовка основания, технология укладки, шлифовка/лакировка паркета, ПВХ-плитка' }
  ]},
  { icon: '✨', title: 'Потолки и стены', items: [
    { name: 'Натяжные и подвесные потолки', desc: 'Натяжные потолки, гипсокартонные конструкции, многоуровневые решения с подсветкой' },
    { name: 'Штукатурка и декоративная отделка', desc: 'Механизированная/ручная штукатурка, декоративные покрытия и панно' }
  ]},
  { icon: '⚡', title: 'Инженерные системы', items: [
    { name: 'Электромонтажные работы', desc: 'Прокладка электрики, щитки, УЗО/автоматы, розетки/выключатели, освещение' },
    { name: 'Сантехнические работы', desc: 'Монтаж/замена водопровода, канализации, установка сантехники' },
    { name: 'Отопление и теплые полы', desc: 'Проектирование и монтаж систем отопления, радиаторов, тёплых полов' },
    { name: 'Вентиляция и кондиционирование', desc: 'Приточно-вытяжные системы, монтаж кондиционеров, рекуперация' }
  ]},
  { icon: '🏠', title: 'Кровля и фасад', items: [
    { name: 'Кровельные работы', desc: 'Ремонт и полная замена кровли, устройство пирога кровли, водосточные системы' },
    { name: 'Фасадные работы и утепление', desc: 'Утепление фасадов, отделка фасадными материалами, декоративные фасады' }
  ]},
  { icon: '🌿', title: 'Наружные и ландшафтные', items: [
    { name: 'Благоустройство участка и террас', desc: 'Укладка тротуарной плитки, устройство террас, козырьков, заборов и ворот' },
    { name: 'Наружные конструкции', desc: 'Навесы, веранды, беседки, садовые постройки' }
  ]},
  { icon: '🪟', title: 'Окна, двери и стекло', items: [
    { name: 'Замена и монтаж окон/балконов', desc: 'ПВХ/алюминиевые/деревянные окна, остекление балконов, монтаж откосов' },
    { name: 'Установка дверей', desc: 'Входные и межкомнатные двери — доставка, подгонка, доборы, фурнитура' }
  ]},
  { icon: '🛡', title: 'Специальные работы', items: [
    { name: 'Ремонт после ЧП', desc: 'Восстановление после пожара, залива, грибка — санация, сушка' },
    { name: 'Антисептическая обработка', desc: 'Обработка проблемных зон, защитные составы от плесени' },
    { name: 'Звуко- и теплоизоляция', desc: 'Монтаж шумопоглощающих и теплоизоляционных материалов' }
  ]},
  { icon: '🪑', title: 'Столярные и мебельные', items: [
    { name: 'Мебель на заказ', desc: 'Кухни, шкафы, встроенная мебель, лестницы и отделка деревом' },
    { name: 'Ремонт лестниц и перил', desc: 'Восстановление и финишная отделка деревянных/металлических лестниц' }
  ]},
  { icon: '📐', title: 'Дизайн и проектирование', items: [
    { name: 'Архитектурное и интерьерное проектирование', desc: 'Планы, 3D визуализация, подбор материалов' },
    { name: 'Авторский надзор', desc: 'Контроль качества, соблюдение сметы и сроков' }
  ]},
  { icon: '🔑', title: 'Пакетные решения', items: [
    { name: 'Ремонт под ключ', desc: 'Эконом / стандарт / премиум — готовые комплекты под разные бюджеты' },
    { name: 'Реконструкция коттеджа', desc: 'Полная перестройка планировки, замена коммуникаций и фасада' },
    { name: 'Срочные и аварийные выезды', desc: 'Оперативный выезд при аварийных ситуациях — 24/7' }
  ]}
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [openServices, setOpenServices] = useState<Record<number, boolean>>({});
  const [formSent, setFormSent] = useState(false);
  const [modalSent, setModalSent] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const formNameRef = useRef<HTMLInputElement>(null);
  const formPhoneRef = useRef<HTMLInputElement>(null);
  const modalNameRef = useRef<HTMLInputElement>(null);
  const modalPhoneRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleService = (i: number) => {
    setOpenServices(prev => ({ ...prev, [i]: !prev[i] }));
  };

  const handleFormSubmit = () => {
    if (!formNameRef.current?.value || !formPhoneRef.current?.value) {
      alert('Пожалуйста, заполните все поля');
      return;
    }
    setFormSent(true);
  };

  const handleModalSubmit = () => {
    if (!modalNameRef.current?.value || !modalPhoneRef.current?.value) {
      alert('Пожалуйста, заполните все поля');
      return;
    }
    setModalSent(true);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <style>{`
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        body{font-family:'Segoe UI',Roboto,Arial,sans-serif;background:#1a0f04;color:#f5e6d0;line-height:1.6;overflow-x:hidden}
        a{text-decoration:none;color:inherit}
        button{cursor:pointer;border:none;font-family:inherit}
        ul{list-style:none}
      `}</style>

      {/* Header */}
      <header style={{
        position:'fixed',top:0,left:0,right:0,zIndex:100,
        background:'rgba(26,15,4,0.95)',backdropFilter:'blur(10px)',
        borderBottom:'1px solid rgba(251,191,36,0.15)',
        boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.5)' : 'none',
        transition:'box-shadow 0.3s'
      }}>
        <div style={{maxWidth:1200,margin:'0 auto',padding:'0 20px',height:70,display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <a href="#" style={{fontSize:'1.4rem',fontWeight:800,color:'#fbbf24',letterSpacing:1}}>
            DLX <span style={{color:'#f5e6d0'}}>Ремонт</span>
          </a>
          <nav style={{display:'flex',gap:24,alignItems:'center'}} className="desktop-nav">
            {['services','portfolio','advantages','contacts'].map(s => (
              <a key={s} href={`#${s}`} style={{color:'#e8cba0',fontSize:'.9rem',fontWeight:500}}>{
                s==='services'?'Услуги':s==='portfolio'?'Портфолио':s==='advantages'?'Преимущества':'Контакты'
              }</a>
            ))}
            <button onClick={()=>{setModalOpen(true);setModalSent(false)}} style={{
              background:'linear-gradient(135deg,#f59e0b,#d97706)',color:'#1a0f04',padding:'10px 24px',
              borderRadius:8,fontWeight:700,fontSize:'.9rem',boxShadow:'0 4px 15px rgba(245,158,11,0.3)'
            }}>Заказать звонок</button>
          </nav>
          <button onClick={()=>setMenuOpen(!menuOpen)} className="burger-btn" style={{
            display:'none',flexDirection:'column',gap:5,background:'none',padding:8
          }}>
            <span style={{width:24,height:2,background:'#fbbf24',borderRadius:2,transition:'all .3s',
              transform:menuOpen?'rotate(45deg) translate(5px,5px)':'none'}}></span>
            <span style={{width:24,height:2,background:'#fbbf24',borderRadius:2,transition:'all .3s',
              opacity:menuOpen?0:1}}></span>
            <span style={{width:24,height:2,background:'#fbbf24',borderRadius:2,transition:'all .3s',
              transform:menuOpen?'rotate(-45deg) translate(5px,-5px)':'none'}}></span>
          </button>
        </div>
        {menuOpen && (
          <div style={{
            background:'rgba(26,15,4,0.98)',backdropFilter:'blur(10px)',padding:20,
            display:'flex',flexDirection:'column',gap:16,borderBottom:'1px solid rgba(251,191,36,0.15)'
          }}>
            {[['services','Услуги'],['portfolio','Портфолио'],['advantages','Преимущества'],['contacts','Контакты']].map(([id,label]) => (
              <a key={id} href={`#${id}`} onClick={closeMenu} style={{color:'#f5e6d0',fontSize:'1.1rem',padding:'8px 0',borderBottom:'1px solid rgba(251,191,36,0.1)'}}>{label}</a>
            ))}
            <button onClick={()=>{setModalOpen(true);setModalSent(false);closeMenu()}} style={{
              background:'linear-gradient(135deg,#f59e0b,#d97706)',color:'#1a0f04',padding:'10px 24px',
              borderRadius:8,fontWeight:700,fontSize:'.9rem'
            }}>Заказать звонок</button>
          </div>
        )}
      </header>

      <style>{`
        @media(max-width:768px){
          .desktop-nav{display:none !important}
          .burger-btn{display:flex !important}
        }
      `}</style>

      {/* Hero */}
      <section style={{
        minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',
        textAlign:'center',padding:'100px 20px 60px',position:'relative',overflow:'hidden',
        background:'linear-gradient(135deg,#1a0f04 0%,#2a1a08 40%,#3e260c 100%)'
      }}>
        <div style={{position:'absolute',inset:0,background:'repeating-linear-gradient(45deg,transparent,transparent 40px,rgba(251,191,36,0.03) 40px,rgba(251,191,36,0.03) 80px)',pointerEvents:'none'}}/>
        <div style={{position:'relative',zIndex:1,maxWidth:800}}>
          <div style={{display:'inline-block',background:'rgba(251,191,36,0.15)',border:'1px solid rgba(251,191,36,0.3)',color:'#fbbf24',padding:'8px 20px',borderRadius:50,fontSize:'.85rem',fontWeight:600,marginBottom:24,letterSpacing:1,textTransform:'uppercase'}}>
            ★ Надёжный подрядчик с 2009 года
          </div>
          <h1 style={{fontSize:'clamp(2rem,5vw,3.5rem)',fontWeight:800,color:'#fff',lineHeight:1.2,marginBottom:16}}>
            Ремонт квартир и домов <em style={{fontStyle:'normal',color:'#fbbf24'}}>под ключ</em>
          </h1>
          <p style={{fontSize:'1.15rem',color:'#e8cba0',marginBottom:36,maxWidth:600,marginLeft:'auto',marginRight:'auto'}}>
            Полный цикл ремонтно-строительных работ — от демонтажа до финишной отделки. Бесплатный выезд на замер, работа по договору.
          </p>
          <div style={{display:'flex',gap:16,justifyContent:'center',flexWrap:'wrap',marginBottom:48}}>
            <button onClick={()=>{setModalOpen(true);setModalSent(false)}} style={{
              background:'linear-gradient(135deg,#f59e0b,#d97706)',color:'#1a0f04',padding:'10px 24px',
              borderRadius:8,fontWeight:700,fontSize:'.9rem',boxShadow:'0 4px 15px rgba(245,158,11,0.3)'
            }}>Бесплатный замер</button>
            <a href="#services" style={{
              border:'2px solid #f59e0b',color:'#fbbf24',padding:'10px 24px',borderRadius:8,
              fontWeight:700,fontSize:'.9rem',background:'transparent',display:'inline-block'
            }}>Наши услуги</a>
          </div>
          <div style={{display:'flex',gap:32,justifyContent:'center',flexWrap:'wrap'}}>
            {[['500+','Проектов'],['15 лет','Опыт'],['100%','По договору'],['24/7','На связи']].map(([n,l])=>(
              <div key={n} style={{textAlign:'center'}}>
                <div style={{fontSize:'1.8rem',fontWeight:800,color:'#fbbf24'}}>{n}</div>
                <div style={{fontSize:'.8rem',color:'#d4a86a',marginTop:2}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" style={{padding:'80px 20px',background:'#150c03'}}>
        <div style={{maxWidth:1200,margin:'0 auto'}}>
          <div style={{textAlign:'center',marginBottom:48}}>
            <h2 style={{fontSize:'clamp(1.6rem,3.5vw,2.4rem)',fontWeight:800,color:'#fff',marginBottom:12}}>
              Услуги и <span style={{color:'#fbbf24'}}>цены</span>
            </h2>
            <p style={{color:'#d4a86a',fontSize:'1rem',maxWidth:600,margin:'0 auto'}}>
              Полный спектр ремонтно-строительных работ для квартир, домов и коттеджей
            </p>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:20}}>
            {services.map((s, i) => (
              <div key={i} style={{
                background:'linear-gradient(135deg,rgba(62,38,12,0.6),rgba(42,26,8,0.8))',
                border:'1px solid rgba(251,191,36,0.12)',borderRadius:16,overflow:'hidden',
                transition:'all 0.4s',cursor:'pointer'
              }}>
                <div onClick={()=>toggleService(i)} style={{padding:24,display:'flex',alignItems:'center',gap:16}}>
                  <div style={{
                    width:48,height:48,borderRadius:12,
                    background:'linear-gradient(135deg,rgba(251,191,36,0.2),rgba(251,191,36,0.08))',
                    display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,fontSize:'1.4rem'
                  }}>{s.icon}</div>
                  <h3 style={{fontSize:'1rem',fontWeight:700,color:'#fdf8f0',flex:1,margin:0}}>{s.title}</h3>
                  <span style={{
                    color:'#fbbf24',fontSize:'0.8rem',transition:'transform 0.3s',flexShrink:0,
                    width:28,height:28,display:'flex',alignItems:'center',justifyContent:'center',
                    borderRadius:'50%',border:'1px solid rgba(251,191,36,0.3)',
                    transform: openServices[i] ? 'rotate(180deg)' : 'none'
                  }}>▼</span>
                </div>
                <div style={{
                  maxHeight: openServices[i] ? 600 : 0, overflow:'hidden', transition:'max-height 0.4s ease'
                }}>
                  <div style={{padding:'0 24px 24px',borderTop:'1px solid rgba(251,191,36,0.1)',paddingTop:16}}>
                    {s.items.map((item, j) => (
                      <div key={j} style={{padding:'8px 0',color:'#e8cba0',fontSize:'.9rem',display:'flex',gap:10,alignItems:'flex-start'}}>
                        <span style={{color:'#f59e0b',flexShrink:0,marginTop:2,fontSize:'.7rem'}}>✦</span>
                        <div><strong style={{color:'#f5e6d0',fontWeight:600}}>{item.name}</strong> — {item.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" style={{padding:'80px 20px',background:'#1a0f04'}}>
        <div style={{maxWidth:1200,margin:'0 auto'}}>
          <div style={{textAlign:'center',marginBottom:48}}>
            <h2 style={{fontSize:'clamp(1.6rem,3.5vw,2.4rem)',fontWeight:800,color:'#fff',marginBottom:12}}>
              Наше <span style={{color:'#fbbf24'}}>портфолио</span>
            </h2>
            <p style={{color:'#d4a86a',fontSize:'1rem',maxWidth:600,margin:'0 auto'}}>Примеры выполненных работ — фото до и после ремонта</p>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:20}}>
            {['Ремонт квартиры 65 м²','Коттедж под ключ','Ванная комната','Кухня-гостиная'].map((label,i)=>(
              <div key={i} style={{
                position:'relative',borderRadius:16,overflow:'hidden',aspectRatio:'1/1',
                background:'linear-gradient(135deg,#3e260c,#2a1a08)',
                border:'1px solid rgba(251,191,36,0.1)',transition:'all 0.4s',
                display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:16
              }}>
                <div style={{
                  position:'absolute',top:16,left:16,
                  background:'linear-gradient(135deg,#f59e0b,#d97706)',color:'#1a0f04',
                  padding:'4px 12px',borderRadius:6,fontSize:'.75rem',fontWeight:700
                }}>До / После</div>
                <div style={{
                  width:64,height:64,borderRadius:'50%',background:'rgba(251,191,36,0.1)',
                  display:'flex',alignItems:'center',justifyContent:'center'
                }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                    <polyline points="9 22 9 12 15 12 15 22"/>
                  </svg>
                </div>
                <div style={{fontSize:'.9rem',color:'#d4a86a',fontWeight:500}}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section id="advantages" style={{padding:'80px 20px',background:'#150c03'}}>
        <div style={{maxWidth:1200,margin:'0 auto'}}>
          <div style={{textAlign:'center',marginBottom:48}}>
            <h2 style={{fontSize:'clamp(1.6rem,3.5vw,2.4rem)',fontWeight:800,color:'#fff',marginBottom:12}}>
              Наши <span style={{color:'#fbbf24'}}>преимущества</span>
            </h2>
            <p style={{color:'#d4a86a',fontSize:'1rem',maxWidth:600,margin:'0 auto'}}>Почему клиенты выбирают DLX Ремонт</p>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(250px,1fr))',gap:20}}>
            {[
              {icon:<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,title:'Бесплатный выезд на замер',desc:'Приедем, оценим объём работ и составим смету — бесплатно и без обязательств'},
              {icon:<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,title:'Работаем по договору',desc:'Все условия, сроки и стоимость фиксируются в официальном договоре'},
              {icon:<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,title:'Стаж 15 лет',desc:'Большой опыт в ремонте и строительстве — более 500 успешно завершённых проектов'},
              {icon:<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,title:'Гарантия качества',desc:'Предоставляем гарантию на все выполненные работы — уверены в результате'}
            ].map((a,i)=>(
              <div key={i} style={{
                background:'linear-gradient(135deg,rgba(62,38,12,0.5),rgba(42,26,8,0.7))',
                border:'1px solid rgba(251,191,36,0.1)',borderRadius:16,padding:'32px 24px',textAlign:'center',transition:'all 0.4s'
              }}>
                <div style={{
                  width:64,height:64,borderRadius:16,
                  background:'linear-gradient(135deg,rgba(251,191,36,0.2),rgba(251,191,36,0.05))',
                  display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 20px'
                }}>{a.icon}</div>
                <h3 style={{fontSize:'1.05rem',fontWeight:700,color:'#fdf8f0',marginBottom:8}}>{a.title}</h3>
                <p style={{fontSize:'.88rem',color:'#d4a86a',lineHeight:1.5}}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contacts */}
      <section id="contacts" style={{padding:'80px 20px',background:'#1a0f04'}}>
        <div style={{maxWidth:1200,margin:'0 auto'}}>
          <div style={{textAlign:'center',marginBottom:48}}>
            <h2 style={{fontSize:'clamp(1.6rem,3.5vw,2.4rem)',fontWeight:800,color:'#fff',marginBottom:12}}>
              Свяжитесь <span style={{color:'#fbbf24'}}>с нами</span>
            </h2>
            <p style={{color:'#d4a86a',fontSize:'1rem',maxWidth:600,margin:'0 auto'}}>Оставьте заявку или позвоните — мы ответим в течение 15 минут</p>
          </div>
          <div className="contacts-layout" style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:40,alignItems:'start'}}>
            <div style={{display:'flex',flexDirection:'column',gap:24}}>
              {[
                {href:'tel:+79999999999',label:'Телефон',value:'+7 999 999-99-99',
                  icon:<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>},
                {href:'https://t.me/+79999999999',label:'Telegram',value:'+7 999 999-99-99',target:'_blank',
                  icon:<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21.198 2.433a2.242 2.242 0 0 0-1.022.215l-16.5 7.5a2.25 2.25 0 0 0 .126 4.303l3.2.9.8 3.2a1.5 1.5 0 0 0 2.557.645l2.057-2.057 4.026 2.986a2.25 2.25 0 0 0 3.49-1.21l3.75-15a2.25 2.25 0 0 0-2.484-2.482z" strokeLinejoin="round"/></svg>},
              ].map((c,i)=>(
                <a key={i} href={c.href} target={c.target||undefined} style={{
                  background:'linear-gradient(135deg,rgba(62,38,12,0.5),rgba(42,26,8,0.7))',
                  border:'1px solid rgba(251,191,36,0.12)',borderRadius:16,padding:24,
                  display:'flex',alignItems:'center',gap:16,transition:'all 0.3s'
                }}>
                  <div style={{
                    width:52,height:52,borderRadius:14,
                    background:'linear-gradient(135deg,rgba(251,191,36,0.2),rgba(251,191,36,0.05))',
                    display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0
                  }}>{c.icon}</div>
                  <div>
                    <small style={{color:'#d4a86a',fontSize:'.8rem'}}>{c.label}</small>
                    <span style={{display:'block',color:'#fdf8f0',fontSize:'1.2rem',fontWeight:700,marginTop:4}}>{c.value}</span>
                  </div>
                </a>
              ))}
              <div style={{
                background:'linear-gradient(135deg,rgba(62,38,12,0.5),rgba(42,26,8,0.7))',
                border:'1px solid rgba(251,191,36,0.12)',borderRadius:16,padding:24,
                display:'flex',alignItems:'center',gap:16
              }}>
                <div style={{
                  width:52,height:52,borderRadius:14,
                  background:'linear-gradient(135deg,rgba(251,191,36,0.2),rgba(251,191,36,0.05))',
                  display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0
                }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </div>
                <div>
                  <small style={{color:'#d4a86a',fontSize:'.8rem'}}>Режим работы</small>
                  <span style={{display:'block',color:'#fdf8f0',fontSize:'1.2rem',fontWeight:700,marginTop:4}}>Пн-Вс: 8:00 — 22:00</span>
                </div>
              </div>
            </div>

            {/* Form */}
            <div style={{
              background:'linear-gradient(135deg,rgba(62,38,12,0.5),rgba(42,26,8,0.7))',
              border:'1px solid rgba(251,191,36,0.12)',borderRadius:16,padding:32
            }}>
              {!formSent ? (
                <>
                  <h3 style={{fontSize:'1.3rem',fontWeight:700,color:'#fdf8f0',marginBottom:8}}>Оставить заявку</h3>
                  <p style={{color:'#d4a86a',fontSize:'.9rem',marginBottom:24}}>Заполните форму и мы перезвоним вам в ближайшее время</p>
                  <div style={{marginBottom:16}}>
                    <label style={{display:'block',color:'#e8cba0',fontSize:'.85rem',fontWeight:600,marginBottom:6}}>Ваше имя</label>
                    <input ref={formNameRef} type="text" placeholder="Как к вам обращаться?" style={{
                      width:'100%',padding:'12px 16px',borderRadius:10,border:'1px solid rgba(251,191,36,0.2)',
                      background:'rgba(26,15,4,0.6)',color:'#fdf8f0',fontSize:'1rem',outline:'none',boxSizing:'border-box'
                    }}/>
                  </div>
                  <div style={{marginBottom:16}}>
                    <label style={{display:'block',color:'#e8cba0',fontSize:'.85rem',fontWeight:600,marginBottom:6}}>Телефон</label>
                    <input ref={formPhoneRef} type="tel" placeholder="+7 (___) ___-__-__" style={{
                      width:'100%',padding:'12px 16px',borderRadius:10,border:'1px solid rgba(251,191,36,0.2)',
                      background:'rgba(26,15,4,0.6)',color:'#fdf8f0',fontSize:'1rem',outline:'none',boxSizing:'border-box'
                    }}/>
                  </div>
                  <button onClick={handleFormSubmit} style={{
                    width:'100%',padding:14,borderRadius:10,
                    background:'linear-gradient(135deg,#f59e0b,#d97706)',color:'#1a0f04',
                    fontSize:'1rem',fontWeight:700,marginTop:8,boxShadow:'0 4px 15px rgba(245,158,11,0.3)'
                  }}>Отправить заявку</button>
                </>
              ) : (
                <div style={{textAlign:'center',padding:24}}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="1.5" style={{margin:'0 auto 12px',display:'block'}}>
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                  <h4 style={{color:'#fdf8f0',fontSize:'1.1rem',marginBottom:6}}>Заявка отправлена!</h4>
                  <p style={{color:'#d4a86a',fontSize:'.9rem'}}>Мы перезвоним вам в ближайшее время</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media(max-width:768px){
          .contacts-layout{grid-template-columns:1fr !important}
        }
      `}</style>

      {/* Footer */}
      <footer style={{background:'#150c03',borderTop:'1px solid rgba(251,191,36,0.1)',padding:'24px 20px',textAlign:'center'}}>
        <p style={{color:'#7a4e1a',fontSize:'.85rem'}}>
          <span style={{color:'#f59e0b',fontWeight:700}}>DLX Ремонт</span> © 2024 — Все права защищены
        </p>
      </footer>

      {/* Modal */}
      {modalOpen && (
        <div onClick={(e)=>{if(e.target===e.currentTarget)setModalOpen(false)}} style={{
          position:'fixed',inset:0,background:'rgba(0,0,0,0.7)',zIndex:200,
          display:'flex',alignItems:'center',justifyContent:'center',padding:20
        }}>
          <div style={{
            background:'linear-gradient(135deg,#3e260c,#2a1a08)',border:'1px solid rgba(251,191,36,0.2)',
            borderRadius:20,padding:40,maxWidth:420,width:'100%',textAlign:'center',position:'relative'
          }}>
            <button onClick={()=>setModalOpen(false)} style={{
              position:'absolute',top:16,right:16,background:'none',color:'#d4a86a',fontSize:'1.5rem'
            }}>×</button>
            {!modalSent ? (
              <>
                <h3 style={{fontSize:'1.4rem',fontWeight:700,color:'#fdf8f0',marginBottom:8}}>Заказать звонок</h3>
                <p style={{color:'#d4a86a',fontSize:'.9rem',marginBottom:24}}>Оставьте номер и мы перезвоним в течение 15 минут</p>
                <div style={{marginBottom:16,textAlign:'left'}}>
                  <label style={{display:'block',color:'#e8cba0',fontSize:'.85rem',fontWeight:600,marginBottom:6}}>Ваше имя</label>
                  <input ref={modalNameRef} type="text" placeholder="Как к вам обращаться?" style={{
                    width:'100%',padding:'12px 16px',borderRadius:10,border:'1px solid rgba(251,191,36,0.2)',
                    background:'rgba(26,15,4,0.6)',color:'#fdf8f0',fontSize:'1rem',outline:'none',boxSizing:'border-box'
                  }}/>
                </div>
                <div style={{marginBottom:16,textAlign:'left'}}>
                  <label style={{display:'block',color:'#e8cba0',fontSize:'.85rem',fontWeight:600,marginBottom:6}}>Телефон</label>
                  <input ref={modalPhoneRef} type="tel" placeholder="+7 (___) ___-__-__" style={{
                    width:'100%',padding:'12px 16px',borderRadius:10,border:'1px solid rgba(251,191,36,0.2)',
                    background:'rgba(26,15,4,0.6)',color:'#fdf8f0',fontSize:'1rem',outline:'none',boxSizing:'border-box'
                  }}/>
                </div>
                <button onClick={handleModalSubmit} style={{
                  width:'100%',padding:14,borderRadius:10,
                  background:'linear-gradient(135deg,#f59e0b,#d97706)',color:'#1a0f04',
                  fontSize:'1rem',fontWeight:700,marginTop:8,boxShadow:'0 4px 15px rgba(245,158,11,0.3)'
                }}>Перезвоните мне</button>
              </>
            ) : (
              <div style={{padding:24}}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="1.5" style={{margin:'0 auto 12px',display:'block'}}>
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                <h4 style={{color:'#fdf8f0',fontSize:'1.1rem',marginBottom:6}}>Заявка отправлена!</h4>
                <p style={{color:'#d4a86a',fontSize:'.9rem'}}>Мы перезвоним вам в ближайшее время</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
