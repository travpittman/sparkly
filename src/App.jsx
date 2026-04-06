import { useState, createContext, useContext } from "react";

/* ── i18n ─────────────────────────────────────────────── */
const LANGS = [
  { code: "en", flag: "🇬🇧", label: "English" },
  { code: "de", flag: "🇩🇪", label: "Deutsch" },
  { code: "fr", flag: "🇫🇷", label: "Français" },
  { code: "es", flag: "🇪🇸", label: "Español" },
  { code: "it", flag: "🇮🇹", label: "Italiano" },
  { code: "pt", flag: "🇧🇷", label: "Português" },
  { code: "tr", flag: "🇹🇷", label: "Türkçe" },
  { code: "ar", flag: "🇸🇦", label: "العربية" },
  { code: "ja", flag: "🇯🇵", label: "日本語" },
];

const TR = {
  en: { chats:"Chats",status:"Status",plans:"Plans",me:"Me",all:"All",friends:"Friends",groups:"Groups",newMsgs:"new messages",search:"Search contacts...",typeMsg:"Type a message...",online:"online",members:"members",myStatus:"My Status",tapAdd:"Tap to add a status",tapView:"Tap to view",newUpdates:"NEW UPDATES",viewed:"VIEWED",newStatus:"New Status ✨",text:"✍️ Text",photo:"📸 Photo",video:"🎬 Video",mind:"What's on your mind?",bg:"BACKGROUND",pickPhoto:"CHOOSE A PHOTO",pickVideo:"CHOOSE A VIDEO",caption:"Add a caption...",postStatus:"Post Status ✨",replySent:"Reply sent! ✨",replyTo:"Reply to",close:"Close",send:"Send",upcoming:"UPCOMING",yourStatus:"YOUR STATUS",imIn:"I'm in! ✨",maybe:"Maybe 🤔",cant:"Can't 😢",whos:"WHO'S COMING",going:"Going",waiting:"Waiting",ideas:"IDEAS 💡",addIdea:"Add an idea...",add:"Add",planIt:"Plan Something ✨",whatPlan:"What's the plan?",theme:"PICK A THEME",date:"Date",time:"Time",where:"📍 Where?",invite:"INVITE FRIENDS",createPlan:"Create Plan ✨",newGroup:"New Group ✨",groupName:"Group name...",addFriends:"ADD FRIENDS",createGroup:"Create Group ✨",editProfile:"Edit Profile",name:"Name",username:"Username",save:"Save Changes ✨",cancel:"Cancel",lang:"LANGUAGE",recording:"Recording",choosePic:"Choose a Picture",noResults:"No contacts found",camera:"Camera",record:"Record",photos:"📸 Photos",videos:"🎬 Videos",updates:"updates",update:"update",you:"You" },
  de: { chats:"Chats",status:"Status",plans:"Pläne",me:"Ich",all:"Alle",friends:"Freunde",groups:"Gruppen",newMsgs:"neue Nachrichten",search:"Kontakte suchen...",typeMsg:"Nachricht schreiben...",online:"online",members:"Mitglieder",myStatus:"Mein Status",tapAdd:"Tippen um Status zu erstellen",tapView:"Tippen zum Ansehen",newUpdates:"NEUE UPDATES",viewed:"GESEHEN",newStatus:"Neuer Status ✨",text:"✍️ Text",photo:"📸 Foto",video:"🎬 Video",mind:"Was denkst du gerade?",bg:"HINTERGRUND",pickPhoto:"FOTO AUSWÄHLEN",pickVideo:"VIDEO AUSWÄHLEN",caption:"Beschriftung hinzufügen...",postStatus:"Status posten ✨",replySent:"Antwort gesendet! ✨",replyTo:"Antwort an",close:"Schließen",send:"Senden",upcoming:"BEVORSTEHEND",yourStatus:"DEIN STATUS",imIn:"Bin dabei! ✨",maybe:"Vielleicht 🤔",cant:"Kann nicht 😢",whos:"WER KOMMT",going:"Dabei",waiting:"Ausstehend",ideas:"IDEEN 💡",addIdea:"Idee hinzufügen...",add:"Hinzufügen",planIt:"Etwas planen ✨",whatPlan:"Was ist der Plan?",theme:"THEMA WÄHLEN",date:"Datum",time:"Uhrzeit",where:"📍 Wo?",invite:"FREUNDE EINLADEN",createPlan:"Plan erstellen ✨",newGroup:"Neue Gruppe ✨",groupName:"Gruppenname...",addFriends:"FREUNDE HINZUFÜGEN",createGroup:"Gruppe erstellen ✨",editProfile:"Profil bearbeiten",name:"Name",username:"Benutzername",save:"Änderungen speichern ✨",cancel:"Abbrechen",lang:"SPRACHE",recording:"Aufnahme",choosePic:"Bild auswählen",noResults:"Keine Kontakte gefunden",camera:"Kamera",record:"Aufnehmen",photos:"📸 Fotos",videos:"🎬 Videos",updates:"Updates",update:"Update",you:"Du" },
  fr: { chats:"Discussions",status:"Statut",plans:"Plans",me:"Moi",all:"Tout",friends:"Amis",groups:"Groupes",newMsgs:"nouveaux messages",search:"Rechercher des contacts...",typeMsg:"Écrire un message...",online:"en ligne",members:"membres",myStatus:"Mon Statut",tapAdd:"Appuyez pour ajouter un statut",tapView:"Appuyez pour voir",newUpdates:"NOUVELLES MISES À JOUR",viewed:"VU",newStatus:"Nouveau Statut ✨",text:"✍️ Texte",photo:"📸 Photo",video:"🎬 Vidéo",mind:"Qu'avez-vous en tête?",bg:"ARRIÈRE-PLAN",pickPhoto:"CHOISIR UNE PHOTO",pickVideo:"CHOISIR UNE VIDÉO",caption:"Ajouter une légende...",postStatus:"Publier le Statut ✨",replySent:"Réponse envoyée! ✨",replyTo:"Répondre à",close:"Fermer",send:"Envoyer",upcoming:"À VENIR",yourStatus:"VOTRE STATUT",imIn:"Je suis là! ✨",maybe:"Peut-être 🤔",cant:"Pas possible 😢",whos:"QUI VIENT",going:"Présent",waiting:"En attente",ideas:"IDÉES 💡",addIdea:"Ajouter une idée...",add:"Ajouter",planIt:"Planifier quelque chose ✨",whatPlan:"C'est quoi le plan?",theme:"CHOISIR UN THÈME",date:"Date",time:"Heure",where:"📍 Où?",invite:"INVITER DES AMIS",createPlan:"Créer un Plan ✨",newGroup:"Nouveau Groupe ✨",groupName:"Nom du groupe...",addFriends:"AJOUTER DES AMIS",createGroup:"Créer le Groupe ✨",editProfile:"Modifier le Profil",name:"Nom",username:"Pseudo",save:"Enregistrer ✨",cancel:"Annuler",lang:"LANGUE",recording:"Enregistrement",choosePic:"Choisir une image",noResults:"Aucun contact trouvé",camera:"Caméra",record:"Enregistrer",photos:"📸 Photos",videos:"📸 Vidéos",updates:"mises à jour",update:"mise à jour",you:"Vous" },
  es: { chats:"Chats",status:"Estado",plans:"Planes",me:"Yo",all:"Todo",friends:"Amigos",groups:"Grupos",newMsgs:"mensajes nuevos",search:"Buscar contactos...",typeMsg:"Escribe un mensaje...",online:"en línea",members:"miembros",myStatus:"Mi Estado",tapAdd:"Toca para añadir un estado",tapView:"Toca para ver",newUpdates:"NUEVAS ACTUALIZACIONES",viewed:"VISTO",newStatus:"Nuevo Estado ✨",text:"✍️ Texto",photo:"📸 Foto",video:"🎬 Vídeo",mind:"¿Qué estás pensando?",bg:"FONDO",pickPhoto:"ELEGIR UNA FOTO",pickVideo:"ELEGIR UN VÍDEO",caption:"Añadir descripción...",postStatus:"Publicar Estado ✨",replySent:"¡Respuesta enviada! ✨",replyTo:"Responder a",close:"Cerrar",send:"Enviar",upcoming:"PRÓXIMOS",yourStatus:"TU ESTADO",imIn:"¡Me apunto! ✨",maybe:"Quizás 🤔",cant:"No puedo 😢",whos:"QUIÉN VIENE",going:"Confirmado",waiting:"Pendiente",ideas:"IDEAS 💡",addIdea:"Añadir una idea...",add:"Añadir",planIt:"Planear algo ✨",whatPlan:"¿Cuál es el plan?",theme:"ELEGIR TEMA",date:"Fecha",time:"Hora",where:"📍 ¿Dónde?",invite:"INVITAR AMIGOS",createPlan:"Crear Plan ✨",newGroup:"Nuevo Grupo ✨",groupName:"Nombre del grupo...",addFriends:"AÑADIR AMIGOS",createGroup:"Crear Grupo ✨",editProfile:"Editar Perfil",name:"Nombre",username:"Usuario",save:"Guardar ✨",cancel:"Cancelar",lang:"IDIOMA",recording:"Grabando",choosePic:"Elegir imagen",noResults:"No se encontraron contactos",camera:"Cámara",record:"Grabar",photos:"📸 Fotos",videos:"🎬 Vídeos",updates:"actualizaciones",update:"actualización",you:"Tú" },
  it: { chats:"Chat",status:"Stato",plans:"Piani",me:"Io",all:"Tutto",friends:"Amici",groups:"Gruppi",newMsgs:"nuovi messaggi",search:"Cerca contatti...",typeMsg:"Scrivi un messaggio...",online:"online",members:"membri",myStatus:"Il Mio Stato",tapAdd:"Tocca per aggiungere uno stato",tapView:"Tocca per vedere",newUpdates:"NUOVI AGGIORNAMENTI",viewed:"VISTO",newStatus:"Nuovo Stato ✨",text:"✍️ Testo",photo:"📸 Foto",video:"🎬 Video",mind:"Cosa stai pensando?",bg:"SFONDO",pickPhoto:"SCEGLI UNA FOTO",pickVideo:"SCEGLI UN VIDEO",caption:"Aggiungi didascalia...",postStatus:"Pubblica Stato ✨",replySent:"Risposta inviata! ✨",replyTo:"Rispondi a",close:"Chiudi",send:"Invia",upcoming:"IN ARRIVO",yourStatus:"IL TUO STATO",imIn:"Ci sono! ✨",maybe:"Forse 🤔",cant:"Non posso 😢",whos:"CHI VIENE",going:"Confermato",waiting:"In attesa",ideas:"IDEE 💡",addIdea:"Aggiungi un'idea...",add:"Aggiungi",planIt:"Pianifica qualcosa ✨",whatPlan:"Qual è il piano?",theme:"SCEGLI UN TEMA",date:"Data",time:"Ora",where:"📍 Dove?",invite:"INVITA AMICI",createPlan:"Crea Piano ✨",newGroup:"Nuovo Gruppo ✨",groupName:"Nome del gruppo...",addFriends:"AGGIUNGI AMICI",createGroup:"Crea Gruppo ✨",editProfile:"Modifica Profilo",name:"Nome",username:"Nome utente",save:"Salva ✨",cancel:"Annulla",lang:"LINGUA",recording:"Registrazione",choosePic:"Scegli un'immagine",noResults:"Nessun contatto trovato",camera:"Fotocamera",record:"Registra",photos:"📸 Foto",videos:"🎬 Video",updates:"aggiornamenti",update:"aggiornamento",you:"Tu" },
  pt: { chats:"Conversas",status:"Status",plans:"Planos",me:"Eu",all:"Tudo",friends:"Amigos",groups:"Grupos",newMsgs:"novas mensagens",search:"Buscar contatos...",typeMsg:"Digite uma mensagem...",online:"online",members:"membros",myStatus:"Meu Status",tapAdd:"Toque para adicionar um status",tapView:"Toque para ver",newUpdates:"NOVAS ATUALIZAÇÕES",viewed:"VISTO",newStatus:"Novo Status ✨",text:"✍️ Texto",photo:"📸 Foto",video:"🎬 Vídeo",mind:"No que você está pensando?",bg:"FUNDO",pickPhoto:"ESCOLHER UMA FOTO",pickVideo:"ESCOLHER UM VÍDEO",caption:"Adicionar legenda...",postStatus:"Publicar Status ✨",replySent:"Resposta enviada! ✨",replyTo:"Responder a",close:"Fechar",send:"Enviar",upcoming:"PRÓXIMOS",yourStatus:"SEU STATUS",imIn:"Tô dentro! ✨",maybe:"Talvez 🤔",cant:"Não posso 😢",whos:"QUEM VEM",going:"Confirmado",waiting:"Pendente",ideas:"IDEIAS 💡",addIdea:"Adicionar uma ideia...",add:"Adicionar",planIt:"Planejar algo ✨",whatPlan:"Qual é o plano?",theme:"ESCOLHER TEMA",date:"Data",time:"Hora",where:"📍 Onde?",invite:"CONVIDAR AMIGOS",createPlan:"Criar Plano ✨",newGroup:"Novo Grupo ✨",groupName:"Nome do grupo...",addFriends:"ADICIONAR AMIGOS",createGroup:"Criar Grupo ✨",editProfile:"Editar Perfil",name:"Nome",username:"Usuário",save:"Salvar ✨",cancel:"Cancelar",lang:"IDIOMA",recording:"Gravando",choosePic:"Escolher imagem",noResults:"Nenhum contato encontrado",camera:"Câmera",record:"Gravar",photos:"📸 Fotos",videos:"🎬 Vídeos",updates:"atualizações",update:"atualização",you:"Você" },
  tr: { chats:"Sohbetler",status:"Durum",plans:"Planlar",me:"Ben",all:"Hepsi",friends:"Arkadaşlar",groups:"Gruplar",newMsgs:"yeni mesaj",search:"Kişi ara...",typeMsg:"Mesaj yaz...",online:"çevrimiçi",members:"üye",myStatus:"Durumum",tapAdd:"Durum eklemek için dokun",tapView:"Görüntülemek için dokun",newUpdates:"YENİ GÜNCELLEMELER",viewed:"GÖRÜLDÜ",newStatus:"Yeni Durum ✨",text:"✍️ Metin",photo:"📸 Fotoğraf",video:"🎬 Video",mind:"Ne düşünüyorsun?",bg:"ARKA PLAN",pickPhoto:"FOTOĞRAF SEÇ",pickVideo:"VİDEO SEÇ",caption:"Açıklama ekle...",postStatus:"Durumu Paylaş ✨",replySent:"Yanıt gönderildi! ✨",replyTo:"Yanıtla",close:"Kapat",send:"Gönder",upcoming:"YAKLAŞAN",yourStatus:"DURUMUN",imIn:"Ben varım! ✨",maybe:"Belki 🤔",cant:"Gelemem 😢",whos:"KİM GELİYOR",going:"Gelecek",waiting:"Bekliyor",ideas:"FİKİRLER 💡",addIdea:"Fikir ekle...",add:"Ekle",planIt:"Bir şey planla ✨",whatPlan:"Plan ne?",theme:"TEMA SEÇ",date:"Tarih",time:"Saat",where:"📍 Nerede?",invite:"ARKADAŞ DAVET ET",createPlan:"Plan Oluştur ✨",newGroup:"Yeni Grup ✨",groupName:"Grup adı...",addFriends:"ARKADAŞ EKLE",createGroup:"Grup Oluştur ✨",editProfile:"Profili Düzenle",name:"İsim",username:"Kullanıcı adı",save:"Kaydet ✨",cancel:"İptal",lang:"DİL",recording:"Kayıt",choosePic:"Resim seç",noResults:"Kişi bulunamadı",camera:"Kamera",record:"Kaydet",photos:"📸 Fotoğraflar",videos:"🎬 Videolar",updates:"güncelleme",update:"güncelleme",you:"Sen" },
  ar: { chats:"المحادثات",status:"الحالة",plans:"الخطط",me:"أنا",all:"الكل",friends:"الأصدقاء",groups:"المجموعات",newMsgs:"رسائل جديدة",search:"البحث عن جهات اتصال...",typeMsg:"اكتب رسالة...",online:"متصل",members:"أعضاء",myStatus:"حالتي",tapAdd:"اضغط لإضافة حالة",tapView:"اضغط للعرض",newUpdates:"تحديثات جديدة",viewed:"تمت المشاهدة",newStatus:"حالة جديدة ✨",text:"✍️ نص",photo:"📸 صورة",video:"🎬 فيديو",mind:"بماذا تفكر؟",bg:"الخلفية",pickPhoto:"اختر صورة",pickVideo:"اختر فيديو",caption:"أضف تعليق...",postStatus:"نشر الحالة ✨",replySent:"تم الإرسال! ✨",replyTo:"الرد على",close:"إغلاق",send:"إرسال",upcoming:"القادمة",yourStatus:"حالتك",imIn:"أنا موجود! ✨",maybe:"ربما 🤔",cant:"لا أستطيع 😢",whos:"من سيأتي",going:"مؤكد",waiting:"بانتظار",ideas:"أفكار 💡",addIdea:"أضف فكرة...",add:"إضافة",planIt:"خطط لشيء ✨",whatPlan:"ما هي الخطة؟",theme:"اختر موضوع",date:"التاريخ",time:"الوقت",where:"📍 أين؟",invite:"دعوة أصدقاء",createPlan:"إنشاء خطة ✨",newGroup:"مجموعة جديدة ✨",groupName:"اسم المجموعة...",addFriends:"إضافة أصدقاء",createGroup:"إنشاء مجموعة ✨",editProfile:"تعديل الملف",name:"الاسم",username:"اسم المستخدم",save:"حفظ ✨",cancel:"إلغاء",lang:"اللغة",recording:"تسجيل",choosePic:"اختر صورة",noResults:"لا توجد جهات اتصال",camera:"كاميرا",record:"تسجيل",photos:"📸 صور",videos:"🎬 فيديوهات",updates:"تحديثات",update:"تحديث",you:"أنت" },
  ja: { chats:"チャット",status:"ステータス",plans:"プラン",me:"自分",all:"すべて",friends:"友達",groups:"グループ",newMsgs:"件の新着メッセージ",search:"連絡先を検索...",typeMsg:"メッセージを入力...",online:"オンライン",members:"メンバー",myStatus:"マイステータス",tapAdd:"タップしてステータスを追加",tapView:"タップして表示",newUpdates:"新しい更新",viewed:"閲覧済み",newStatus:"新しいステータス ✨",text:"✍️ テキスト",photo:"📸 写真",video:"🎬 動画",mind:"何を考えていますか？",bg:"背景",pickPhoto:"写真を選択",pickVideo:"動画を選択",caption:"キャプションを追加...",postStatus:"ステータスを投稿 ✨",replySent:"返信送信済み！✨",replyTo:"返信先",close:"閉じる",send:"送信",upcoming:"今後の予定",yourStatus:"あなたのステータス",imIn:"参加します！✨",maybe:"たぶん 🤔",cant:"行けない 😢",whos:"参加者",going:"参加",waiting:"未回答",ideas:"アイデア 💡",addIdea:"アイデアを追加...",add:"追加",planIt:"何か計画する ✨",whatPlan:"何を計画する？",theme:"テーマを選択",date:"日付",time:"時間",where:"📍 どこで？",invite:"友達を招待",createPlan:"プランを作成 ✨",newGroup:"新しいグループ ✨",groupName:"グループ名...",addFriends:"友達を追加",createGroup:"グループを作成 ✨",editProfile:"プロフィール編集",name:"名前",username:"ユーザー名",save:"保存 ✨",cancel:"キャンセル",lang:"言語",recording:"録音中",choosePic:"画像を選択",noResults:"連絡先が見つかりません",camera:"カメラ",record:"録音",photos:"📸 写真",videos:"🎬 動画",updates:"件の更新",update:"件の更新",you:"あなた" },
};

const LangCtx = createContext({ t: TR.en, lang: "en" });
const useT = () => useContext(LangCtx).t;

/* ── Mock Data ────────────────────────────────────────── */
const PHOTOS = { cat: { url: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop" }, sunset: { url: "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=400&h=300&fit=crop" }, beach: { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop" }, flowers: { url: "https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=400&h=300&fit=crop" }, food: { url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop" }, dog: { url: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop" } };
const VIDEOS = { dance: { thumb: "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=400&h=250&fit=crop", video: "https://www.w3schools.com/html/mov_bbb.mp4", dur: "0:15" }, nature: { thumb: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=250&fit=crop", video: "https://www.w3schools.com/html/movie.mp4", dur: "0:12" }, funny: { thumb: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=400&h=250&fit=crop", video: "https://www.w3schools.com/html/mov_bbb.mp4", dur: "0:08" } };
const DMS = [{ id:"d1",name:"Luna",emoji:"🌙",lastMsg:"look at my cat lol",time:"2m",unread:3,online:true },{ id:"d2",name:"Mia",emoji:"🦋",lastMsg:"wanna hang out later?",time:"15m",unread:1,online:true },{ id:"d3",name:"Zara",emoji:"⭐",lastMsg:"look at this!!",time:"1h",unread:0,online:false },{ id:"d4",name:"Nico",emoji:"🎮",lastMsg:"gg that was close",time:"2h",unread:0,online:true },{ id:"d5",name:"Ava",emoji:"🌸",lastMsg:"sending you something cute",time:"3h",unread:5,online:false }];
const GROUPS = [{ id:"g1",name:"Besties 💜",emoji:"👯",members:["d1","d2","d3"],lastMsg:"Zara sent a video",time:"5m",unread:12,color:"#c084fc" },{ id:"g2",name:"School Project",emoji:"📚",members:["d4","d5","d1"],lastMsg:"Ava: I finished my part!",time:"30m",unread:4,color:"#f472b6" },{ id:"g3",name:"Dance Crew 💃",emoji:"💃",members:["d2","d3","d5","d1"],lastMsg:"Zara: practice at 4?",time:"1h",unread:0,color:"#fb923c" },{ id:"g4",name:"Sleepover Planning",emoji:"🛌",members:["d1","d2"],lastMsg:"Mia: I'll bring snacks!!",time:"2h",unread:0,color:"#34d399" }];
const INIT_PLANS = [{ id:"p1",title:"Shopping & Ice Cream",emoji:"🛍️",date:"Saturday, Apr 5",time:"2:00 PM",location:"City Centre Mall",color:"#c084fc",going:["d1","d2","d3"],maybe:["d5"],notYet:[],ideas:["Check out the new shoe store","Try the gelato place"] },{ id:"p2",title:"Sleepover at Luna's",emoji:"🛌",date:"Friday, Apr 11",time:"6:00 PM",location:"Luna's house",color:"#f472b6",going:["d1","d2"],maybe:[],notYet:["d3"],ideas:["Movie marathon","Bake cookies"] },{ id:"p3",title:"Bike Ride Adventure",emoji:"🚲",date:"Sunday, Apr 13",time:"10:00 AM",location:"Donauinsel",color:"#34d399",going:["d4"],maybe:["d1","d5"],notYet:["d2"],ideas:["Picnic by the river"] }];
const PLAN_THEMES = [{emoji:"🛍️",label:"Shopping"},{emoji:"🎬",label:"Movie"},{emoji:"🍕",label:"Food"},{emoji:"🏖️",label:"Beach"},{emoji:"🚲",label:"Bike Ride"},{emoji:"🎮",label:"Gaming"},{emoji:"💃",label:"Dance"},{emoji:"🛌",label:"Sleepover"},{emoji:"📚",label:"Study"},{emoji:"🎉",label:"Party"},{emoji:"🌳",label:"Park"},{emoji:"🎨",label:"Creative"}];
const EMOJI_CATS = [{label:"Smileys",emojis:["😀","😂","🥹","😍","🤩","😎","🥳","😜","🤗","😇","🙃","😏","🤭","😅","😭","🥺","😤","🤯"]},{label:"Hearts",emojis:["❤️","🧡","💛","💚","💙","💜","🖤","🤍","💕","💞","💓","💗","💖","💝","🫶","💌"]},{label:"Fun",emojis:["✨","🔥","💫","⭐","🌈","🎉","🎵","💃","🎮","🎨","📸","🎬","🏆","💎","🫧","👍"]},{label:"Food",emojis:["🍕","🍔","🍟","🍩","🍪","🧁","🍰","🍫","🍿","🍦","🍓","🍉","☕","🧋","🥤","🍹"]}];
const AVATAR_EMOJIS = ["🌟","🌙","🦋","⭐","🎮","🌸","🐱","🦊","🐼","🦄","🌈","🎵","💎","🌺","🍩","🎯","🐧","🌻","🍓","🎪","🦁","💫","🏆","🎨"];
const STATUS_COLORS = ["linear-gradient(135deg,#7c3aed,#c084fc)","linear-gradient(135deg,#f472b6,#fb923c)","linear-gradient(135deg,#34d399,#6ee7b7)","linear-gradient(135deg,#3b82f6,#67e8f9)","linear-gradient(135deg,#f59e0b,#fbbf24)","linear-gradient(135deg,#ec4899,#8b5cf6)"];
const FRIEND_STATUSES = [{friendId:"d1",type:"photo",photoKey:"cat",caption:"my baby 🐱💕",time:"20m ago",seen:false},{friendId:"d2",type:"text",text:"shopping day tomorrow!! 🛍️",bg:"linear-gradient(135deg,#f472b6,#fb923c)",time:"45m ago",seen:false},{friendId:"d3",type:"photo",photoKey:"sunset",caption:"tonight's sky 🌅",time:"1h ago",seen:false},{friendId:"d4",type:"text",text:"new high score 🎮🔥",bg:"linear-gradient(135deg,#3b82f6,#67e8f9)",time:"2h ago",seen:true},{friendId:"d5",type:"photo",photoKey:"flowers",caption:"found these 🌸",time:"3h ago",seen:true}];
const INIT_MSGS = {d1:[{from:"them",text:"hiii!!",time:"2:28 PM"},{from:"me",text:"heyyy!!",time:"2:29 PM"},{from:"them",type:"photo",photoKey:"cat",caption:"look at my cat lol",time:"2:31 PM"},{from:"me",text:"AWWW so cute!! 😍😍",time:"2:31 PM"},{from:"them",type:"voice",duration:7,time:"2:32 PM"},{from:"me",type:"photo",photoKey:"dog",caption:"mine says hi 🐶",time:"2:32 PM"},{from:"them",text:"omg so funny 😂",time:"2:33 PM"}],g1:[{from:"d1",text:"what are we doing this weekend??",time:"3:10 PM"},{from:"d2",text:"shopping?? I need new shoes",time:"3:11 PM"},{from:"d3",type:"video",videoKey:"dance",caption:"Check this out!!",time:"3:11 PM"},{from:"me",text:"omg so good!! 🤩",time:"3:12 PM"},{from:"d2",type:"voice",duration:4,time:"3:13 PM"},{from:"d1",text:"who's coming tomorrow?",time:"3:15 PM"}]};

/* ── Shared Components ────────────────────────────────── */

function EmojiPicker({ onSelect }) {
  const [c, setC] = useState(0);
  return (
    <div style={{ background: "white", borderTop: "1px solid #ede9fe", padding: "8px 12px 12px" }}>
      <div style={{ display: "flex", gap: 4, marginBottom: 8, overflowX: "auto" }}>
        {EMOJI_CATS.map((ct, i) => (
          <button key={ct.label} onClick={() => setC(i)} style={{ padding: "5px 10px", borderRadius: 12, border: "none", whiteSpace: "nowrap", background: c === i ? "#f3e8ff" : "transparent", color: c === i ? "#7c3aed" : "#a1a1aa", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>{ct.label}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(8,1fr)", gap: 2, maxHeight: 130, overflowY: "auto" }}>
        {EMOJI_CATS[c].emojis.map(e => (
          <button key={e} onClick={() => onSelect(e)} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", padding: 4, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>{e}</button>
        ))}
      </div>
    </div>
  );
}

function Avatar({ value, size, radius, border }) {
  const s = size || 48;
  const isImg = typeof value === "string" && (value.startsWith("blob:") || value.startsWith("data:") || value.startsWith("http"));
  return isImg
    ? <img src={value} alt="" style={{ width: s, height: s, borderRadius: radius || "50%", objectFit: "cover", border: border || "none", display: "block" }} />
    : <div style={{ width: s, height: s, borderRadius: radius || "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: s * 0.46, border: border || "none" }}>{value}</div>;
}

function AvatarPicker({ cur, onSelect, onClose }) {
  const t = useT();
  const handleFile = e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => { const dataUrl = ev.target.result; if (dataUrl) { onSelect(dataUrl); onClose(); } };
    reader.readAsDataURL(file);
  };
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 60, background: "rgba(59,7,100,0.3)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center" }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: "white", borderRadius: 24, padding: 20, width: "85%", maxWidth: 320, animation: "popIn 0.2s ease-out" }}>
        <h3 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 700, color: "#3b0764", textAlign: "center" }}>{t.choosePic}</h3>
        <label style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "12px", borderRadius: 16, border: "2px dashed #d8b4fe", background: "#faf5ff", cursor: "pointer", marginBottom: 12 }}>
          <span style={{ fontSize: 20 }}>📷</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#7c3aed" }}>Upload a photo</span>
          <input type="file" accept="image/*" onChange={handleFile} style={{ display: "none" }} />
        </label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 8 }}>
          {AVATAR_EMOJIS.map(e => (
            <button key={e} onClick={() => { onSelect(e); onClose(); }} style={{ width: "100%", aspectRatio: "1", borderRadius: 14, border: "none", cursor: "pointer", background: cur === e ? "#f3e8ff" : "white", outline: cur === e ? "2px solid #a78bfa" : "2px solid #ede9fe", fontSize: 24, display: "flex", alignItems: "center", justifyContent: "center" }}>{e}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

function VideoPlayer({ src, thumb, onClose }) {
  const t = useT();
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 60, background: "rgba(0,0,0,0.85)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ width: "90%", maxWidth: 360, borderRadius: 16, overflow: "hidden" }}>
        <video src={src} poster={thumb} controls autoPlay playsInline style={{ width: "100%", display: "block" }} />
      </div>
      <button onClick={onClose} style={{ marginTop: 16, background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 20, padding: "8px 24px", color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>{t.close}</button>
    </div>
  );
}

function AttachPicker({ onSendPhoto, onSendVideo, onClose }) {
  const t = useT();
  return (
    <div style={{ background: "white", borderTop: "1px solid #ede9fe", padding: "10px 12px 14px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: "#3b0764" }}>{t.send}</span>
        <button onClick={onClose} style={{ background: "#f3e8ff", border: "none", borderRadius: "50%", width: 24, height: 24, cursor: "pointer", color: "#7c3aed", fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
      </div>
      <p style={{ fontSize: 11, fontWeight: 700, color: "#7c3aed", margin: "0 0 6px" }}>{t.photos}</p>
      <div style={{ display: "flex", gap: 8, marginBottom: 10, overflowX: "auto" }}>
        {Object.keys(PHOTOS).map(k => (
          <div key={k} onClick={() => onSendPhoto(k)} style={{ width: 56, height: 56, borderRadius: 12, overflow: "hidden", cursor: "pointer", flexShrink: 0 }}>
            <img src={PHOTOS[k].url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        ))}
      </div>
      <p style={{ fontSize: 11, fontWeight: 700, color: "#7c3aed", margin: "0 0 6px" }}>{t.videos}</p>
      <div style={{ display: "flex", gap: 8, overflowX: "auto" }}>
        {Object.keys(VIDEOS).map(k => (
          <div key={k} onClick={() => onSendVideo(k)} style={{ width: 56, height: 56, borderRadius: 12, overflow: "hidden", cursor: "pointer", flexShrink: 0, position: "relative" }}>
            <img src={VIDEOS[k].thumb} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.2)" }}>
              <div style={{ width: 20, height: 20, borderRadius: "50%", background: "rgba(255,255,255,0.85)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10 }}>▶</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Voice Bubble ─────────────────────────────────────── */

function VoiceBubble({ isMe, duration, audioUrl }) {
  const [playing, setPlaying] = useState(false);
  const [prog, setProg] = useState(0);
  const audioRef = { current: null };
  const toggle = () => {
    if (playing) { setPlaying(false); if (audioRef.current) { audioRef.current.pause(); audioRef.current = null; } return; }
    setPlaying(true); setProg(0);
    if (audioUrl) {
      const a = new Audio(); a.src = audioUrl; audioRef.current = a;
      a.onloadedmetadata = () => {
        const rd = a.duration && isFinite(a.duration) ? a.duration : (duration || 5);
        a.play().catch(() => {});
        const tick = () => { if (a.paused || a.ended) { setProg(100); setPlaying(false); return; } setProg((a.currentTime / rd) * 100); requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
      };
      a.onended = () => { setPlaying(false); setProg(100); };
      a.load();
    } else {
      const start = Date.now(); const durMs = (duration || 5) * 1000;
      const tick = () => { const el = Date.now() - start; if (el >= durMs) { setProg(100); setPlaying(false); return; } setProg((el / durMs) * 100); requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }
  };
  const bars = [3, 5, 8, 4, 7, 10, 6, 9, 4, 7, 11, 5, 8, 6, 10, 4, 7, 9, 5, 8, 3, 6, 10, 7];
  return (
    <div onClick={toggle} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 20, background: isMe ? "linear-gradient(135deg,#a78bfa,#c084fc)" : "white", borderBottomRightRadius: isMe ? 6 : 20, borderBottomLeftRadius: isMe ? 20 : 6, boxShadow: "0 1px 4px rgba(0,0,0,0.05)", cursor: "pointer", minWidth: 180 }}>
      <div style={{ width: 30, height: 30, borderRadius: "50%", background: isMe ? "rgba(255,255,255,0.25)" : "#f3e8ff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, flexShrink: 0, color: isMe ? "white" : "#7c3aed" }}>{playing ? "⏸" : "▶"}</div>
      <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 1, height: 24 }}>
        {bars.map((h, i) => (
          <div key={i} style={{ width: 3, borderRadius: 2, height: h * 2, background: isMe ? (i / bars.length * 100 < prog ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.3)") : (i / bars.length * 100 < prog ? "#a78bfa" : "#e9d5ff"), transition: "background 0.1s" }} />
        ))}
      </div>
      <span style={{ fontSize: 11, fontWeight: 600, color: isMe ? "rgba(255,255,255,0.8)" : "#a78bfa", flexShrink: 0 }}>{duration ? `0:${String(duration).padStart(2, "0")}` : "0:05"}</span>
    </div>
  );
}

/* ── Message Bubble ───────────────────────────────────── */

function MsgBubble({ m, isGroup, prevFrom, getName, getEmoji, onPlayVideo }) {
  const isMe = m.from === "me";
  const sender = isGroup && !isMe ? (() => { const f = DMS.find(d => d.id === m.from); return f ? { name: getName(f.id), emoji: getEmoji(f.id) } : null; })() : null;
  const showName = sender && prevFrom !== m.from;
  const br = isMe ? 6 : 20;
  const bl = isMe ? 20 : 6;

  if (m.type === "photo") {
    const p = PHOTOS[m.photoKey];
    return (
      <div style={{ alignSelf: isMe ? "flex-end" : "flex-start", maxWidth: "65%" }}>
        {showName && <div style={{ fontSize: 11, fontWeight: 600, color: "#a78bfa", marginBottom: 2, marginLeft: 4 }}>{sender.emoji} {sender.name}</div>}
        <div style={{ borderRadius: 18, overflow: "hidden", borderBottomRightRadius: br, borderBottomLeftRadius: bl, boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}>
          <img src={p?.url} alt="" style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }} />
          {m.caption && <div style={{ padding: "8px 12px", background: isMe ? "linear-gradient(135deg,#a78bfa,#c084fc)" : "white", color: isMe ? "white" : "#3b0764", fontSize: 13 }}>{m.caption}</div>}
        </div>
        <div style={{ fontSize: 10, color: "#c4b5fd", marginTop: 3, textAlign: isMe ? "right" : "left" }}>{m.time}</div>
      </div>
    );
  }
  if (m.type === "video") {
    const v = VIDEOS[m.videoKey];
    return (
      <div style={{ alignSelf: isMe ? "flex-end" : "flex-start", maxWidth: "65%" }}>
        {showName && <div style={{ fontSize: 11, fontWeight: 600, color: "#a78bfa", marginBottom: 2, marginLeft: 4 }}>{sender.emoji} {sender.name}</div>}
        <div onClick={() => onPlayVideo(v)} style={{ borderRadius: 18, overflow: "hidden", borderBottomRightRadius: br, borderBottomLeftRadius: bl, boxShadow: "0 2px 10px rgba(0,0,0,0.1)", cursor: "pointer" }}>
          <div style={{ position: "relative" }}>
            <img src={v?.thumb} alt="" style={{ width: "100%", aspectRatio: "16/10", objectFit: "cover", display: "block" }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.15)" }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.9)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>▶</div>
            </div>
          </div>
          {m.caption && <div style={{ padding: "8px 12px", background: isMe ? "linear-gradient(135deg,#a78bfa,#c084fc)" : "white", color: isMe ? "white" : "#3b0764", fontSize: 13 }}>{m.caption}</div>}
        </div>
        <div style={{ fontSize: 10, color: "#c4b5fd", marginTop: 3, textAlign: isMe ? "right" : "left" }}>{m.time}</div>
      </div>
    );
  }
  if (m.type === "voice") {
    return (
      <div style={{ alignSelf: isMe ? "flex-end" : "flex-start", maxWidth: "75%" }}>
        {showName && <div style={{ fontSize: 11, fontWeight: 600, color: "#a78bfa", marginBottom: 2, marginLeft: 4 }}>{sender.emoji} {sender.name}</div>}
        <VoiceBubble isMe={isMe} duration={m.duration} audioUrl={m.audioUrl} />
        <div style={{ fontSize: 10, color: "#c4b5fd", marginTop: 3, textAlign: isMe ? "right" : "left" }}>{m.time}</div>
      </div>
    );
  }
  return (
    <div style={{ alignSelf: isMe ? "flex-end" : "flex-start", maxWidth: "78%" }}>
      {showName && <div style={{ fontSize: 11, fontWeight: 600, color: "#a78bfa", marginBottom: 2, marginLeft: 4 }}>{sender.emoji} {sender.name}</div>}
      <div style={{ padding: "10px 14px", borderRadius: 20, fontSize: 14, lineHeight: 1.45, background: isMe ? "linear-gradient(135deg,#a78bfa,#c084fc)" : "white", color: isMe ? "white" : "#3b0764", borderBottomRightRadius: br, borderBottomLeftRadius: bl, boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>{m.text}</div>
      <div style={{ fontSize: 10, color: "#c4b5fd", marginTop: 3, textAlign: isMe ? "right" : "left" }}>{m.time}</div>
    </div>
  );
}

/* ── Contact Profile ──────────────────────────────────── */

function ContactProfile({ chat, onBack, getName, getEmoji, onRename, onChangeEmoji, blocked, onBlock }) {
  const t = useT();
  const [editingName, setEditingName] = useState(false);
  const [nameVal, setNameVal] = useState(getName(chat.id));
  const [showAvP, setShowAvP] = useState(false);
  const dn = getName(chat.id);
  const de = getEmoji(chat.id);
  const isImg = typeof de === "string" && (de.startsWith("blob:") || de.startsWith("data:"));
  const isGroup = "members" in chat;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "linear-gradient(180deg,#faf5ff,#fdf4ff,#fff1f2)", position: "relative" }}>
      <div style={{ padding: "16px 16px 0" }}>
        <div onClick={onBack} style={{ cursor: "pointer", fontSize: 18, width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "#f3e8ff", color: "#7c3aed" }}>←</div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "0 24px 24px" }}>
        <div style={{ textAlign: "center", marginTop: 16 }}>
          <div onClick={() => setShowAvP(true)} style={{ width: 100, height: 100, borderRadius: "50%", margin: "0 auto 16px", background: "linear-gradient(135deg,#a78bfa,#f472b6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, border: "3px solid white", boxShadow: "0 4px 20px rgba(167,139,250,0.3)", cursor: "pointer", overflow: "hidden", position: "relative" }}>
            {isImg ? <img src={de} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : de}
            <div style={{ position: "absolute", bottom: 2, right: 2, width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#a78bfa,#f472b6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, border: "2px solid white", color: "white" }}>📷</div>
          </div>
          {editingName ? (
            <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 8 }}>
              <input value={nameVal} onChange={e => setNameVal(e.target.value)} onKeyDown={e => { if (e.key === "Enter") { if (nameVal.trim()) onRename(chat.id, nameVal.trim()); setEditingName(false); } }} autoFocus style={{ padding: "8px 14px", borderRadius: 14, border: "2px solid #c084fc", background: "white", color: "#3b0764", fontSize: 16, fontWeight: 600, outline: "none", textAlign: "center", width: 180 }} />
              <button onClick={() => { if (nameVal.trim()) onRename(chat.id, nameVal.trim()); setEditingName(false); }} style={{ background: "linear-gradient(135deg,#a78bfa,#f472b6)", border: "none", borderRadius: 12, color: "white", fontSize: 12, fontWeight: 700, padding: "8px 14px", cursor: "pointer" }}>Save</button>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginBottom: 4 }}>
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#3b0764" }}>{dn}</h2>
              <button onClick={() => { setNameVal(dn); setEditingName(true); }} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 14, color: "#a78bfa" }}>✏️</button>
            </div>
          )}
          {isGroup && <p style={{ color: "#a78bfa", fontSize: 12, margin: "0 0 4px" }}>{chat.members.length + 1} {t.members}</p>}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 24 }}>
          <div style={{ padding: "14px 16px", borderRadius: 16, background: "white", border: "1px solid #ede9fe" }}>
            <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: "#7c3aed", marginBottom: 8 }}>Profile Picture</p>
            <p style={{ margin: 0, fontSize: 13, color: "#6b21a8" }}>Tap the picture above to change it. You can upload a real photo from your device or pick an emoji.</p>
          </div>
          <div style={{ padding: "14px 16px", borderRadius: 16, background: "white", border: "1px solid #ede9fe" }}>
            <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: "#7c3aed", marginBottom: 8 }}>{t.name}</p>
            <p style={{ margin: 0, fontSize: 13, color: "#6b21a8" }}>Tap the ✏️ next to the name above to give this contact a custom name.</p>
          </div>
          {!isGroup && <button onClick={() => onBlock(chat.id)} style={{ width: "100%", padding: 14, borderRadius: 16, border: "none", background: blocked ? "#dcfce7" : "#fee2e2", color: blocked ? "#166534" : "#dc2626", fontSize: 15, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>{blocked ? "🟢 Unblock " + dn : "🚫 Block " + dn}</button>}
        </div>
      </div>
      {showAvP && <AvatarPicker cur={de} onSelect={e => onChangeEmoji(chat.id, e)} onClose={() => setShowAvP(false)} />}
    </div>
  );
}

/* ── Chat View ────────────────────────────────────────── */

function ChatView({ chat, onBack, getName, getEmoji, onRename, onChangeEmoji, blocked, onBlock }) {
  const t = useT();
  const [msg, setMsg] = useState("");
  const isGroup = "members" in chat;
  const [messages, setMessages] = useState(INIT_MSGS[chat.id] || [{ from: isGroup ? chat.members[0] : "them", text: "Hey! 👋", time: "now" }]);
  const [showEmoji, setShowEmoji] = useState(false);
  const [showAttach, setShowAttach] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editVal, setEditVal] = useState("");
  const [showAvP, setShowAvP] = useState(false);
  const [playV, setPlayV] = useState(null);
  const [recording, setRecording] = useState(false);
  const [recTime, setRecTime] = useState(0);
  const [recInterval, setRecInterval] = useState(null);
  const [mediaRec, setMediaRec] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const dn = getName(chat.id);
  const de = getEmoji(chat.id);
  const isImg = typeof de === "string" && (de.startsWith("blob:") || de.startsWith("data:"));

  const send = () => { if (!msg.trim()) return; setMessages([...messages, { from: "me", text: msg, time: "now" }]); setMsg(""); setShowEmoji(false); setShowAttach(false); };

  const startRec = async () => {
    setShowEmoji(false); setShowAttach(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mt = MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? "audio/webm;codecs=opus" : MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : "";
      const rec = mt ? new MediaRecorder(stream, { mimeType: mt }) : new MediaRecorder(stream);
      const chunks = [];
      rec.ondataavailable = e => { if (e.data.size > 0) chunks.push(e.data); };
      rec.start(200);
      setMediaRec({ recorder: rec, chunks, stream });
      setRecording(true); setRecTime(0);
      const iv = setInterval(() => setRecTime(tt => tt + 1), 1000);
      setRecInterval(iv);
    } catch (e) {
      setRecording(true); setRecTime(0); setMediaRec(null);
      const iv = setInterval(() => setRecTime(tt => tt + 1), 1000);
      setRecInterval(iv);
    }
  };

  const cancelRec = () => {
    setRecording(false); clearInterval(recInterval); setRecTime(0);
    if (mediaRec) { try { mediaRec.stream.getTracks().forEach(tt => tt.stop()); mediaRec.recorder.stop(); } catch (e) {} }
    setMediaRec(null);
  };

  const sendVoice = () => {
    const dur = Math.max(recTime, 1);
    setRecording(false); clearInterval(recInterval); setRecTime(0);
    if (mediaRec && mediaRec.recorder.state !== "inactive") {
      const { recorder, chunks, stream } = mediaRec;
      recorder.onstop = () => {
        stream.getTracks().forEach(tt => tt.stop());
        if (chunks.length > 0) {
          const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
          const url = URL.createObjectURL(blob);
          setMessages(prev => [...prev, { from: "me", type: "voice", duration: dur, audioUrl: url, time: "now" }]);
        } else {
          setMessages(prev => [...prev, { from: "me", type: "voice", duration: dur, time: "now" }]);
        }
      };
      recorder.stop();
    } else {
      setMessages(prev => [...prev, { from: "me", type: "voice", duration: dur, time: "now" }]);
    }
    setMediaRec(null);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "linear-gradient(180deg,#faf5ff,#fdf4ff,#fff1f2)", position: "relative" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderBottom: "1px solid #f3e8ff", background: "rgba(255,255,255,0.85)", zIndex: 10 }}>
        <div onClick={onBack} style={{ cursor: "pointer", fontSize: 18, width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "#f3e8ff", color: "#7c3aed" }}>←</div>
        <div onClick={() => setShowProfile(true)} style={{ width: 38, height: 38, borderRadius: isGroup ? 14 : "50%", background: isGroup ? `linear-gradient(135deg,${chat.color}33,${chat.color}15)` : "linear-gradient(135deg,#f3e8ff,#fce7f3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, border: "2px solid #e9d5ff", cursor: "pointer", overflow: "hidden" }}>
          {isImg ? <img src={de} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : de}
        </div>
        <div style={{ flex: 1 }}>
          {editing ? (
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              <input value={editVal} onChange={e => setEditVal(e.target.value)} onKeyDown={e => { if (e.key === "Enter") { if (editVal.trim()) onRename(chat.id, editVal.trim()); setEditing(false); } }} autoFocus style={{ flex: 1, padding: "4px 10px", borderRadius: 10, border: "2px solid #c084fc", background: "white", color: "#3b0764", fontSize: 14, fontWeight: 600, outline: "none", minWidth: 0 }} />
              <button onClick={() => { if (editVal.trim()) onRename(chat.id, editVal.trim()); setEditing(false); }} style={{ background: "linear-gradient(135deg,#a78bfa,#f472b6)", border: "none", borderRadius: 8, color: "white", fontSize: 11, fontWeight: 700, padding: "4px 10px", cursor: "pointer" }}>Save</button>
            </div>
          ) : (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ fontWeight: 600, fontSize: 15, color: "#3b0764" }}>{dn}</div>
                <button onClick={() => { setEditVal(dn); setEditing(true); }} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, color: "#a78bfa" }}>✏️</button>
              </div>
              <div style={{ fontSize: 11, color: isGroup ? "#a78bfa" : blocked ? "#f87171" : "#34d399" }}>
                {blocked ? "Blocked" : isGroup ? chat.members.map(id => getName(id)).join(", ") + ", " + t.you : t.online}
              </div>
            </>
          )}
        </div>
        {!isGroup && (
          <div style={{ position: "relative" }}>
            <button onClick={() => setShowMenu(!showMenu)} style={{ width: 32, height: 32, borderRadius: "50%", border: "none", background: "#f3e8ff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: "#7c3aed" }}>⋮</button>
            {showMenu && (
              <div style={{ position: "absolute", right: 0, top: 36, background: "white", borderRadius: 14, boxShadow: "0 4px 20px rgba(0,0,0,0.15)", padding: 4, zIndex: 20, minWidth: 140, animation: "popIn 0.15s ease-out" }}>
                <button onClick={() => { onBlock(chat.id); setShowMenu(false); }} style={{ width: "100%", padding: "10px 14px", border: "none", background: "none", borderRadius: 10, cursor: "pointer", fontSize: 13, fontWeight: 600, color: blocked ? "#34d399" : "#ef4444", textAlign: "left", display: "flex", alignItems: "center", gap: 8 }}>
                  {blocked ? "🟢 Unblock" : "🚫 Block"}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 6 }} onClick={() => { setShowEmoji(false); setShowAttach(false); }}>
        {messages.map((m, i) => (
          <MsgBubble key={i} m={m} isGroup={isGroup} prevFrom={i > 0 ? messages[i - 1].from : null} getName={getName} getEmoji={getEmoji} onPlayVideo={v => setPlayV(v)} />
        ))}
      </div>

      {/* Input area */}
      {blocked ? (
        <div style={{ padding: "14px 16px", borderTop: "1px solid #f3e8ff", background: "rgba(255,255,255,0.85)", textAlign: "center" }}>
          <p style={{ margin: 0, fontSize: 13, color: "#f87171", fontWeight: 600 }}>🚫 You blocked {dn}. Tap ⋮ to unblock.</p>
        </div>
      ) : recording ? (
        <div style={{ display: "flex", gap: 8, padding: "10px 12px", borderTop: "1px solid #f3e8ff", background: "rgba(255,255,255,0.85)", alignItems: "center" }}>
          <button onClick={cancelRec} style={{ width: 34, height: 34, borderRadius: "50%", border: "none", background: "#fee2e2", fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "#ef4444" }}>✕</button>
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", borderRadius: 24, background: "#fef2f2", border: "2px solid #fecaca" }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444", animation: "pulse 1s infinite" }} />
            <span style={{ fontSize: 14, fontWeight: 600, color: "#ef4444" }}>{t.recording}</span>
            <span style={{ fontSize: 13, color: "#b91c1c", marginLeft: "auto", fontFamily: "monospace" }}>{Math.floor(recTime / 60)}:{String(recTime % 60).padStart(2, "0")}</span>
          </div>
          <button onClick={sendVoice} style={{ width: 34, height: 34, borderRadius: "50%", border: "none", cursor: "pointer", background: "linear-gradient(135deg,#a78bfa,#f472b6)", color: "white", fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>↑</button>
        </div>
      ) : (
        <div style={{ display: "flex", gap: 6, padding: "10px 12px", borderTop: "1px solid #f3e8ff", background: "rgba(255,255,255,0.85)", alignItems: "center" }}>
          <button onClick={() => { setShowEmoji(!showEmoji); setShowAttach(false); }} style={{ width: 34, height: 34, borderRadius: "50%", border: "none", background: showEmoji ? "#e9d5ff" : "#f3e8ff", fontSize: 15, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>😊</button>
          <button onClick={() => { setShowAttach(!showAttach); setShowEmoji(false); }} style={{ width: 34, height: 34, borderRadius: "50%", border: "none", background: showAttach ? "#e9d5ff" : "#f3e8ff", fontSize: 15, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>📎</button>
          <input value={msg} onChange={e => setMsg(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} onFocus={() => { setShowEmoji(false); setShowAttach(false); }} placeholder={t.typeMsg} style={{ flex: 1, padding: "10px 14px", borderRadius: 24, border: "2px solid #ede9fe", background: "white", color: "#3b0764", fontSize: 14, outline: "none", minWidth: 0 }} />
          {msg.trim()
            ? <button onClick={send} style={{ width: 34, height: 34, borderRadius: "50%", border: "none", cursor: "pointer", background: "linear-gradient(135deg,#a78bfa,#f472b6)", color: "white", fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>↑</button>
            : <button onClick={startRec} style={{ width: 34, height: 34, borderRadius: "50%", border: "none", cursor: "pointer", background: "#f3e8ff", color: "#7c3aed", fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>🎤</button>
          }
        </div>
      )}

      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.3}}`}</style>
      {showEmoji && <EmojiPicker onSelect={e => setMsg(p => p + e)} />}
      {showAttach && <AttachPicker onSendPhoto={k => { setMessages([...messages, { from: "me", type: "photo", photoKey: k, caption: "", time: "now" }]); setShowAttach(false); }} onSendVideo={k => { setMessages([...messages, { from: "me", type: "video", videoKey: k, caption: "", time: "now" }]); setShowAttach(false); }} onClose={() => setShowAttach(false)} />}
      {showAvP && <AvatarPicker cur={de} onSelect={e => onChangeEmoji(chat.id, e)} onClose={() => setShowAvP(false)} />}
      {playV && <VideoPlayer src={playV.video} thumb={playV.thumb} onClose={() => setPlayV(null)} />}
      {showProfile && <div style={{ position: "absolute", inset: 0, zIndex: 50, background: "#faf5ff" }}><ContactProfile chat={chat} onBack={() => setShowProfile(false)} getName={getName} getEmoji={getEmoji} onRename={onRename} onChangeEmoji={onChangeEmoji} blocked={blocked} onBlock={onBlock} /></div>}
    </div>
  );
}

/* ── Status Viewer ────────────────────────────────────── */

function StatusViewer({ status, label, emoji, onClose, isVideo, isMine }) {
  const t = useT();
  const [reply, setReply] = useState("");
  const [sent, setSent] = useState(false);
  const [reactions, setReactions] = useState([]);
  const isPhoto = status.type === "photo";
  const quickReacts = ["❤️", "😂", "🔥", "😍", "👏", "😮"];
  const sendReply = () => { if (!reply.trim()) return; setSent(true); setReply(""); setTimeout(() => setSent(false), 2000); };
  const addReaction = r => { setReactions(p => [...p, r]); setTimeout(() => setReactions(p => p.slice(1)), 1500); };

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 60, display: "flex", flexDirection: "column" }}>
      <div style={{ position: "absolute", inset: 0, background: isPhoto ? "#000" : isVideo ? "#000" : status.bg }} />
      {isPhoto && <img src={PHOTOS[status.photoKey]?.url} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.85 }} />}
      {reactions.map((r, i) => (
        <div key={i} style={{ position: "absolute", left: `${30 + Math.random() * 40}%`, bottom: "15%", fontSize: 32, zIndex: 70, animation: "floatUp 1.5s ease-out forwards", pointerEvents: "none" }}>{r}</div>
      ))}
      <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", height: "100%" }}>
        <div style={{ padding: "16px 16px 0" }}>
          <div style={{ width: "100%", height: 3, borderRadius: 2, background: "rgba(255,255,255,0.3)", marginBottom: 12 }}>
            <div style={{ width: "60%", height: "100%", borderRadius: 2, background: "white" }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{emoji}</div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14, color: "white" }}>{label}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>{status.time || "Just now"}</div>
            </div>
            <div style={{ marginLeft: "auto" }}>
              <button onClick={onClose} style={{ background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 12, padding: "6px 14px", color: "white", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>✕</button>
            </div>
          </div>
        </div>
        <div onClick={isMine && !isVideo ? onClose : undefined} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          {!isPhoto && !isVideo && <p style={{ fontSize: 22, fontWeight: 700, color: "white", textAlign: "center", lineHeight: 1.4 }}>{status.text}</p>}
          {isVideo && <div onClick={e => e.stopPropagation()} style={{ width: "90%", borderRadius: 16, overflow: "hidden" }}><video src={VIDEOS[status.videoKey]?.video} poster={VIDEOS[status.videoKey]?.thumb} controls autoPlay playsInline style={{ width: "100%", display: "block" }} /></div>}
        </div>
        {status.caption && <div style={{ padding: "8px 20px 8px", textAlign: "center" }}><p style={{ fontSize: 15, color: "white", fontWeight: 500, margin: 0, textShadow: "0 1px 8px rgba(0,0,0,0.5)" }}>{status.caption}</p></div>}
        {!isMine && (
          <div onClick={e => e.stopPropagation()} style={{ padding: "8px 12px 14px" }}>
            <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 8 }}>
              {quickReacts.map(r => (
                <button key={r} onClick={() => addReaction(r)} style={{ width: 38, height: 38, borderRadius: "50%", border: "none", background: "rgba(255,255,255,0.15)", fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>{r}</button>
              ))}
            </div>
            {sent ? (
              <div style={{ textAlign: "center", padding: 10, borderRadius: 24, background: "rgba(255,255,255,0.15)" }}>
                <span style={{ color: "white", fontSize: 14, fontWeight: 600 }}>{t.replySent}</span>
              </div>
            ) : (
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <input value={reply} onChange={e => setReply(e.target.value)} onKeyDown={e => e.key === "Enter" && sendReply()} placeholder={`${t.replyTo} ${label}...`} style={{ flex: 1, padding: "10px 16px", borderRadius: 24, border: "none", background: "rgba(255,255,255,0.15)", color: "white", fontSize: 14, outline: "none" }} />
                <button onClick={sendReply} style={{ width: 36, height: 36, borderRadius: "50%", border: "none", cursor: "pointer", background: reply.trim() ? "linear-gradient(135deg,#a78bfa,#f472b6)" : "rgba(255,255,255,0.1)", color: "white", fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>↑</button>
              </div>
            )}
          </div>
        )}
        {isMine && <div style={{ height: 20 }} />}
      </div>
      <style>{`@keyframes floatUp{0%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-120px) scale(1.5)}}`}</style>
    </div>
  );
}

/* ── Status Create Sheet ──────────────────────────────── */

function StatusCreateSheet({ onClose, onPost }) {
  const t = useT();
  const [mode, setMode] = useState("text");
  const [text, setText] = useState("");
  const [bgIdx, setBgIdx] = useState(0);
  const [photoKey, setPhotoKey] = useState(null);
  const [videoKey, setVideoKey] = useState(null);
  const [caption, setCaption] = useState("");
  const post = () => {
    if (mode === "text" && text.trim()) { onPost({ type: "text", text, bg: STATUS_COLORS[bgIdx], time: "Just now" }); onClose(); }
    if (mode === "photo" && photoKey) { onPost({ type: "photo", photoKey, caption, time: "Just now" }); onClose(); }
    if (mode === "video" && videoKey) { onPost({ type: "video", videoKey, caption, time: "Just now" }); onClose(); }
  };
  const canPost = (mode === "text" && text.trim()) || (mode === "photo" && photoKey) || (mode === "video" && videoKey);

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 50, background: "rgba(59,7,100,0.3)", backdropFilter: "blur(8px)", display: "flex", alignItems: "flex-end" }}>
      <div style={{ width: "100%", background: "white", borderRadius: "24px 24px 0 0", padding: 24, maxHeight: "90%", overflowY: "auto", animation: "slideUp 0.3s ease-out" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#3b0764" }}>{t.newStatus}</h3>
          <button onClick={onClose} style={{ background: "#f3e8ff", border: "none", borderRadius: "50%", width: 30, height: 30, cursor: "pointer", color: "#7c3aed", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          {[{ id: "text", label: t.text }, { id: "photo", label: t.photo }, { id: "video", label: t.video }].map(m => (
            <button key={m.id} onClick={() => setMode(m.id)} style={{ flex: 1, padding: 10, borderRadius: 14, border: "none", cursor: "pointer", background: mode === m.id ? "linear-gradient(135deg,#a78bfa,#c084fc)" : "white", outline: mode === m.id ? "none" : "2px solid #ede9fe", color: mode === m.id ? "white" : "#6b21a8", fontSize: 12, fontWeight: 600 }}>{m.label}</button>
          ))}
        </div>
        {mode === "text" && <>
          <div style={{ width: "100%", aspectRatio: "9/12", borderRadius: 20, background: STATUS_COLORS[bgIdx], display: "flex", alignItems: "center", justifyContent: "center", padding: 24, marginBottom: 12 }}>
            <textarea value={text} onChange={e => setText(e.target.value)} placeholder={t.mind} style={{ width: "100%", background: "none", border: "none", color: "white", fontSize: 20, fontWeight: 700, textAlign: "center", resize: "none", outline: "none", fontFamily: "inherit", height: 100 }} />
          </div>
          <p style={{ fontSize: 11, fontWeight: 700, color: "#7c3aed", margin: "0 0 6px" }}>{t.bg}</p>
          <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            {STATUS_COLORS.map((bg, i) => (
              <div key={i} onClick={() => setBgIdx(i)} style={{ width: 36, height: 36, borderRadius: 12, background: bg, cursor: "pointer", outline: bgIdx === i ? "3px solid #3b0764" : "2px solid #ede9fe", outlineOffset: 2 }} />
            ))}
          </div>
        </>}
        {mode === "photo" && <>
          <p style={{ fontSize: 11, fontWeight: 700, color: "#7c3aed", margin: "0 0 8px" }}>{t.pickPhoto}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginBottom: 12 }}>
            {Object.keys(PHOTOS).map(k => (
              <div key={k} onClick={() => setPhotoKey(k)} style={{ aspectRatio: "1", borderRadius: 14, overflow: "hidden", cursor: "pointer", outline: photoKey === k ? "3px solid #a78bfa" : "none", outlineOffset: 2 }}>
                <img src={PHOTOS[k].url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            ))}
          </div>
          {photoKey && <input value={caption} onChange={e => setCaption(e.target.value)} placeholder={t.caption} style={{ width: "100%", padding: "10px 14px", borderRadius: 14, border: "2px solid #ede9fe", background: "#faf5ff", color: "#3b0764", fontSize: 13, outline: "none", marginBottom: 12, boxSizing: "border-box" }} />}
        </>}
        {mode === "video" && <>
          <p style={{ fontSize: 11, fontWeight: 700, color: "#7c3aed", margin: "0 0 8px" }}>{t.pickVideo}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginBottom: 12 }}>
            {Object.keys(VIDEOS).map(k => (
              <div key={k} onClick={() => setVideoKey(k)} style={{ aspectRatio: "1", borderRadius: 14, overflow: "hidden", cursor: "pointer", outline: videoKey === k ? "3px solid #a78bfa" : "none", outlineOffset: 2, position: "relative" }}>
                <img src={VIDEOS[k].thumb} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.2)" }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(255,255,255,0.85)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>▶</div>
                </div>
              </div>
            ))}
          </div>
          {videoKey && <input value={caption} onChange={e => setCaption(e.target.value)} placeholder={t.caption} style={{ width: "100%", padding: "10px 14px", borderRadius: 14, border: "2px solid #ede9fe", background: "#faf5ff", color: "#3b0764", fontSize: 13, outline: "none", marginBottom: 12, boxSizing: "border-box" }} />}
        </>}
        <button onClick={post} disabled={!canPost} style={{ width: "100%", padding: 14, borderRadius: 16, border: "none", background: canPost ? "linear-gradient(135deg,#a78bfa,#f472b6)" : "#e9d5ff", color: "white", fontSize: 15, fontWeight: 700, cursor: "pointer", opacity: canPost ? 1 : 0.5 }}>{t.postStatus}</button>
      </div>
    </div>
  );
}

/* ── Status Tab ───────────────────────────────────────── */

function StatusTab({ getName, getEmoji, profile, myStatuses, friendStatuses, onPostStatus }) {
  const t = useT();
  const [viewing, setViewing] = useState(null);
  const [viewLabel, setViewLabel] = useState("");
  const [viewEmoji, setViewEmoji] = useState("");
  const [creating, setCreating] = useState(false);
  const [viewingMine, setViewingMine] = useState(null);
  const [seenIds, setSeenIds] = useState(new Set(friendStatuses.filter(s => s.seen).map((_, i) => i)));
  const unseen = friendStatuses.filter((_, i) => !seenIds.has(i));
  const seen = friendStatuses.filter((_, i) => seenIds.has(i));
  const viewFriend = (s, idx) => { setViewing(s); setViewLabel(getName(s.friendId)); setViewEmoji(getEmoji(s.friendId)); setSeenIds(p => new Set([...p, idx])); };

  return (
    <div style={{ position: "relative" }}>
      {/* My Status */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 8px", borderRadius: 16, cursor: "pointer", marginBottom: 4 }} onClick={() => myStatuses.length > 0 ? setViewingMine(0) : setCreating(true)}>
        <div style={{ position: "relative" }}>
          <div style={{ width: 52, height: 52, borderRadius: "50%", background: "linear-gradient(135deg,#a78bfa,#f472b6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, border: myStatuses.length > 0 ? "3px solid #a78bfa" : "3px dashed #d8b4fe" }}>{profile.emoji}</div>
          <div style={{ position: "absolute", bottom: -2, right: -2, width: 22, height: 22, borderRadius: "50%", background: "linear-gradient(135deg,#a78bfa,#f472b6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "white", border: "2px solid white" }}>+</div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: 15, color: "#3b0764" }}>{t.myStatus}</div>
          <div style={{ fontSize: 12, color: "#a78bfa" }}>{myStatuses.length > 0 ? `${myStatuses.length} ${myStatuses.length > 1 ? t.updates : t.update} · ${t.tapView}` : t.tapAdd}</div>
        </div>
        <button onClick={e => { e.stopPropagation(); setCreating(true); }} style={{ width: 32, height: 32, borderRadius: "50%", border: "none", background: "#f3e8ff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: "#7c3aed" }}>+</button>
      </div>
      {/* My status thumbnails */}
      {myStatuses.length > 0 && (
        <div style={{ display: "flex", gap: 8, padding: "4px 8px 12px", overflowX: "auto" }}>
          {myStatuses.map((s, i) => (
            <div key={i} onClick={() => setViewingMine(i)} style={{ width: 64, height: 80, borderRadius: 14, overflow: "hidden", flexShrink: 0, cursor: "pointer", position: "relative", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
              {s.type === "photo" && <img src={PHOTOS[s.photoKey]?.url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
              {s.type === "video" && <><img src={VIDEOS[s.videoKey]?.thumb} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /><div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.15)" }}><span style={{ fontSize: 16 }}>▶</span></div></>}
              {s.type === "text" && <div style={{ width: "100%", height: "100%", background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: 6 }}><span style={{ fontSize: 9, color: "white", fontWeight: 700, textAlign: "center", lineHeight: 1.2 }}>{s.text.slice(0, 30)}</span></div>}
            </div>
          ))}
        </div>
      )}
      {/* Unseen statuses */}
      {unseen.length > 0 && <>
        <p style={{ fontSize: 12, fontWeight: 700, color: "#7c3aed", margin: "8px 8px 6px" }}>{t.newUpdates}</p>
        {unseen.map(s => {
          const idx = friendStatuses.indexOf(s);
          return (
            <div key={idx} onClick={() => viewFriend(s, idx)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 8px", borderRadius: 16, cursor: "pointer" }}>
              <div style={{ width: 50, height: 50, borderRadius: "50%", background: "linear-gradient(135deg,#f3e8ff,#fce7f3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, border: "3px solid #a78bfa" }}>{getEmoji(s.friendId)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: "#3b0764" }}>{getName(s.friendId)}</div>
                <div style={{ fontSize: 12, color: "#a78bfa" }}>{s.time}</div>
              </div>
            </div>
          );
        })}
      </>}
      {/* Seen statuses */}
      {seen.length > 0 && <>
        <p style={{ fontSize: 12, fontWeight: 700, color: "#a1a1aa", margin: "12px 8px 6px" }}>{t.viewed}</p>
        {seen.map(s => {
          const idx = friendStatuses.indexOf(s);
          return (
            <div key={idx} onClick={() => viewFriend(s, idx)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 8px", borderRadius: 16, cursor: "pointer" }}>
              <div style={{ width: 50, height: 50, borderRadius: "50%", background: "linear-gradient(135deg,#f3e8ff,#fce7f3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, border: "3px solid #e5e7eb" }}>{getEmoji(s.friendId)}</div>
              <div>
                <div style={{ fontWeight: 400, fontSize: 14, color: "#71717a" }}>{getName(s.friendId)}</div>
                <div style={{ fontSize: 12, color: "#a1a1aa" }}>{s.time}</div>
              </div>
            </div>
          );
        })}
      </>}
      {viewing && <StatusViewer status={viewing} label={viewLabel} emoji={viewEmoji} onClose={() => setViewing(null)} isVideo={viewing.type === "video"} isMine={false} />}
      {viewingMine !== null && myStatuses[viewingMine] && <StatusViewer status={myStatuses[viewingMine]} label={profile.name} emoji={profile.emoji} onClose={() => setViewingMine(null)} isVideo={myStatuses[viewingMine].type === "video"} isMine={true} />}
      {creating && <StatusCreateSheet onClose={() => setCreating(false)} onPost={onPostStatus} />}
    </div>
  );
}

/* ── Profile Tab ──────────────────────────────────────── */

function ProfileTab({ profile, onUpdate, planCount, lang, setLang }) {
  const t = useT();
  const [edit, setEdit] = useState(false);
  const [name, setName] = useState(profile.name);
  const [uname, setUname] = useState(profile.username);
  const [showAvP, setShowAvP] = useState(false);

  if (edit) return (
    <div style={{ padding: "16px 0", position: "relative" }}>
      <h3 style={{ fontSize: 16, fontWeight: 700, color: "#3b0764", textAlign: "center", marginBottom: 20 }}>{t.editProfile}</h3>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
        <div onClick={() => setShowAvP(true)} style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg,#a78bfa,#f472b6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, border: "3px solid white", cursor: "pointer", position: "relative", overflow: "hidden" }}>
          {(profile.emoji.startsWith("blob:") || profile.emoji.startsWith("data:")) ? <img src={profile.emoji} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : profile.emoji}
          <div style={{ position: "absolute", bottom: -2, right: -2, width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#a78bfa,#f472b6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, border: "2px solid white" }}>✏️</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: "0 8px" }}>
        <div>
          <label style={{ fontSize: 12, fontWeight: 700, color: "#7c3aed", marginBottom: 4, display: "block" }}>{t.name}</label>
          <input value={name} onChange={e => setName(e.target.value)} style={{ width: "100%", padding: "12px 16px", borderRadius: 16, border: "2px solid #ede9fe", background: "#faf5ff", color: "#3b0764", fontSize: 15, fontWeight: 600, outline: "none", boxSizing: "border-box" }} />
        </div>
        <div>
          <label style={{ fontSize: 12, fontWeight: 700, color: "#7c3aed", marginBottom: 4, display: "block" }}>{t.username}</label>
          <input value={uname} onChange={e => setUname(e.target.value)} style={{ width: "100%", padding: "12px 16px", borderRadius: 16, border: "2px solid #ede9fe", background: "#faf5ff", color: "#3b0764", fontSize: 15, fontWeight: 500, outline: "none", boxSizing: "border-box" }} />
        </div>
        <button onClick={() => { onUpdate({ ...profile, name: name.trim() || profile.name, username: uname.trim() || profile.username }); setEdit(false); }} style={{ width: "100%", padding: 14, borderRadius: 16, border: "none", background: "linear-gradient(135deg,#a78bfa,#f472b6)", color: "white", fontSize: 15, fontWeight: 700, cursor: "pointer", marginTop: 8 }}>{t.save}</button>
        <button onClick={() => { setName(profile.name); setUname(profile.username); setEdit(false); }} style={{ width: "100%", padding: 12, borderRadius: 16, border: "2px solid #ede9fe", background: "white", color: "#7c3aed", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>{t.cancel}</button>
      </div>
      {showAvP && <AvatarPicker cur={profile.emoji} onSelect={e => onUpdate({ ...profile, emoji: e })} onClose={() => setShowAvP(false)} />}
    </div>
  );

  return (
    <div style={{ paddingTop: 10 }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ width: 80, height: 80, borderRadius: "50%", margin: "10px auto", background: "linear-gradient(135deg,#a78bfa,#f472b6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, border: "3px solid white", boxShadow: "0 4px 20px rgba(167,139,250,0.3)", overflow: "hidden" }}>
          {(profile.emoji.startsWith("blob:") || profile.emoji.startsWith("data:")) ? <img src={profile.emoji} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : profile.emoji}
        </div>
        <h2 style={{ margin: "12px 0 4px", fontSize: 20, fontWeight: 700, color: "#3b0764" }}>{profile.name}</h2>
        <p style={{ color: "#a78bfa", fontSize: 13, margin: 0 }}>{profile.username}</p>
        <div style={{ display: "flex", justifyContent: "center", gap: 32, marginTop: 24 }}>
          {[["5", t.friends], [String(planCount), t.plans], ["2", t.groups]].map(([n, l]) => (
            <div key={l}><div style={{ fontWeight: 700, fontSize: 18, color: "#3b0764" }}>{n}</div><div style={{ fontSize: 11, color: "#a78bfa" }}>{l}</div></div>
          ))}
        </div>
        <button onClick={() => setEdit(true)} style={{ marginTop: 24, padding: "12px 32px", borderRadius: 20, border: "none", background: "linear-gradient(135deg,#a78bfa,#f472b6)", color: "white", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>{t.editProfile}</button>
      </div>
      <div style={{ marginTop: 28, padding: "0 8px" }}>
        <p style={{ fontSize: 12, fontWeight: 700, color: "#7c3aed", margin: "0 0 10px" }}>{t.lang}</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
          {LANGS.map(l => (
            <button key={l.code} onClick={() => setLang(l.code)} style={{ padding: "10px 4px", borderRadius: 14, border: "none", cursor: "pointer", background: lang === l.code ? "#f3e8ff" : "white", outline: lang === l.code ? "2px solid #a78bfa" : "2px solid #ede9fe", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, transition: "all 0.15s" }}>
              <span style={{ fontSize: 20 }}>{l.flag}</span>
              <span style={{ fontSize: 10, fontWeight: 600, color: "#6b21a8" }}>{l.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Plan Detail ──────────────────────────────────────── */

function PlanDetail({ plan, onBack, getName, getEmoji }) {
  const t = useT();
  const [newIdea, setNewIdea] = useState("");
  const [ideas, setIdeas] = useState(plan.ideas);
  const [myS, setMyS] = useState("going");
  const addIdea = () => { if (!newIdea.trim()) return; setIdeas([...ideas, newIdea]); setNewIdea(""); };
  const sts = [{ id: "going", label: t.imIn, c: "#34d399" }, { id: "maybe", label: t.maybe, c: "#fbbf24" }, { id: "cant", label: t.cant, c: "#f87171" }];
  const tag = (id, bg, tc) => <span key={id} style={{ padding: "3px 8px", borderRadius: 10, background: bg, color: tc, fontSize: 11, fontWeight: 500 }}>{getEmoji(id)} {getName(id)}</span>;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "linear-gradient(180deg,#faf5ff,#fdf4ff,#fff1f2)" }}>
      <div style={{ padding: "16px 16px 20px", background: `linear-gradient(135deg,${plan.color}22,${plan.color}11)` }}>
        <div onClick={onBack} style={{ cursor: "pointer", fontSize: 18, width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,0.7)", color: "#7c3aed", marginBottom: 10 }}>←</div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>{plan.emoji}</div>
          <h2 style={{ margin: "0 0 6px", fontSize: 20, fontWeight: 800, color: "#3b0764" }}>{plan.title}</h2>
          <div style={{ fontSize: 13, color: "#6b21a8" }}>📅 {plan.date} 🕐 {plan.time}</div>
          <div style={{ fontSize: 13, color: "#7c3aed", marginTop: 4 }}>📍 {plan.location}</div>
        </div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: 16 }}>
        <p style={{ fontSize: 12, fontWeight: 700, color: "#7c3aed", margin: "0 0 8px" }}>{t.yourStatus}</p>
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {sts.map(s => (
            <button key={s.id} onClick={() => setMyS(s.id)} style={{ flex: 1, padding: "10px 8px", borderRadius: 14, border: "none", cursor: "pointer", background: myS === s.id ? `${s.c}22` : "white", outline: myS === s.id ? `2px solid ${s.c}` : "2px solid #ede9fe", fontSize: 12, fontWeight: 600, color: "#3b0764" }}>{s.label}</button>
          ))}
        </div>
        <p style={{ fontSize: 12, fontWeight: 700, color: "#7c3aed", margin: "0 0 8px" }}>{t.whos}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span style={{ fontSize: 11, color: "#34d399", fontWeight: 700, minWidth: 50 }}>{t.going}</span>
            {plan.going.map(id => tag(id, "#dcfce7", "#166534"))}
            <span style={{ padding: "3px 8px", borderRadius: 10, background: "#dcfce7", color: "#166534", fontSize: 11, fontWeight: 500 }}>🌟 {t.you}</span>
          </div>
          {plan.maybe.length > 0 && (
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <span style={{ fontSize: 11, color: "#fbbf24", fontWeight: 700, minWidth: 50 }}>{t.maybe.replace(" 🤔", "")}</span>
              {plan.maybe.map(id => tag(id, "#fef9c3", "#854d0e"))}
            </div>
          )}
        </div>
        <p style={{ fontSize: 12, fontWeight: 700, color: "#7c3aed", margin: "0 0 8px" }}>{t.ideas}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 12 }}>
          {ideas.map((idea, i) => (
            <div key={i} style={{ padding: "10px 14px", borderRadius: 14, background: "white", border: "1px solid #ede9fe", fontSize: 13, color: "#3b0764" }}>💡 {idea}</div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <input value={newIdea} onChange={e => setNewIdea(e.target.value)} onKeyDown={e => e.key === "Enter" && addIdea()} placeholder={t.addIdea} style={{ flex: 1, padding: "10px 14px", borderRadius: 14, border: "2px solid #ede9fe", background: "white", color: "#3b0764", fontSize: 13, outline: "none" }} />
          <button onClick={addIdea} style={{ padding: "10px 16px", borderRadius: 14, border: "none", cursor: "pointer", background: newIdea.trim() ? "linear-gradient(135deg,#a78bfa,#f472b6)" : "#e9d5ff", color: "white", fontSize: 13, fontWeight: 600 }}>{t.add}</button>
        </div>
      </div>
    </div>
  );
}

/* ── New Plan Sheet ───────────────────────────────────── */

function SheetNewPlan({ onClose, onCreate, getName, getEmoji }) {
  const t = useT();
  const [title, setTitle] = useState("");
  const [theme, setTheme] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [loc, setLoc] = useState("");
  const [inv, setInv] = useState([]);
  const tog = id => setInv(p => p.includes(id) ? p.filter(n => n !== id) : [...p, id]);
  const ok = title.trim() && theme && inv.length > 0;

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 50, background: "rgba(59,7,100,0.3)", backdropFilter: "blur(8px)", display: "flex", alignItems: "flex-end" }}>
      <div style={{ width: "100%", background: "white", borderRadius: "24px 24px 0 0", padding: 24, maxHeight: "88%", overflowY: "auto", animation: "slideUp 0.3s ease-out" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#3b0764" }}>{t.planIt}</h3>
          <button onClick={onClose} style={{ background: "#f3e8ff", border: "none", borderRadius: "50%", width: 30, height: 30, cursor: "pointer", color: "#7c3aed", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
        </div>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder={t.whatPlan} style={{ width: "100%", padding: "12px 16px", borderRadius: 16, border: "2px solid #ede9fe", background: "#faf5ff", color: "#3b0764", fontSize: 14, outline: "none", marginBottom: 14, boxSizing: "border-box" }} />
        <p style={{ fontSize: 12, fontWeight: 700, color: "#7c3aed", margin: "0 0 8px" }}>{t.theme}</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 14 }}>
          {PLAN_THEMES.map(tp => (
            <button key={tp.label} onClick={() => setTheme(tp)} style={{ padding: "10px 4px", borderRadius: 14, border: "none", cursor: "pointer", background: theme?.label === tp.label ? "#f3e8ff" : "white", outline: theme?.label === tp.label ? "2px solid #a78bfa" : "2px solid #ede9fe", display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
              <span style={{ fontSize: 22 }}>{tp.emoji}</span>
              <span style={{ fontSize: 10, fontWeight: 600, color: "#6b21a8" }}>{tp.label}</span>
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          <input value={date} onChange={e => setDate(e.target.value)} placeholder={t.date} style={{ flex: 1, padding: "10px 14px", borderRadius: 14, border: "2px solid #ede9fe", background: "#faf5ff", color: "#3b0764", fontSize: 13, outline: "none", boxSizing: "border-box" }} />
          <input value={time} onChange={e => setTime(e.target.value)} placeholder={t.time} style={{ flex: 1, padding: "10px 14px", borderRadius: 14, border: "2px solid #ede9fe", background: "#faf5ff", color: "#3b0764", fontSize: 13, outline: "none", boxSizing: "border-box" }} />
        </div>
        <input value={loc} onChange={e => setLoc(e.target.value)} placeholder={t.where} style={{ width: "100%", padding: "10px 14px", borderRadius: 14, border: "2px solid #ede9fe", background: "#faf5ff", color: "#3b0764", fontSize: 13, outline: "none", marginBottom: 14, boxSizing: "border-box" }} />
        <p style={{ fontSize: 12, fontWeight: 700, color: "#7c3aed", margin: "0 0 8px" }}>{t.invite}</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
          {DMS.map(f => (
            <button key={f.id} onClick={() => tog(f.id)} style={{ padding: "8px 14px", borderRadius: 20, border: "none", cursor: "pointer", background: inv.includes(f.id) ? "linear-gradient(135deg,#a78bfa,#c084fc)" : "white", outline: inv.includes(f.id) ? "none" : "2px solid #ede9fe", color: inv.includes(f.id) ? "white" : "#3b0764", fontSize: 13, fontWeight: 500 }}>{getEmoji(f.id)} {getName(f.id)}</button>
          ))}
        </div>
        <button disabled={!ok} onClick={() => { onCreate({ id: "p" + Date.now(), title, emoji: theme.emoji, date: date || "TBD", time: time || "TBD", location: loc || "TBD", color: "#c084fc", going: [], maybe: [], notYet: inv, ideas: [] }); onClose(); }} style={{ width: "100%", padding: 14, borderRadius: 16, border: "none", background: ok ? "linear-gradient(135deg,#a78bfa,#f472b6)" : "#e9d5ff", color: "white", fontSize: 15, fontWeight: 700, cursor: "pointer", opacity: ok ? 1 : 0.5 }}>{t.createPlan}</button>
      </div>
    </div>
  );
}

/* ── New Group Sheet ──────────────────────────────────── */

function SheetNewGroup({ onClose, onCreate, getName, getEmoji }) {
  const t = useT();
  const [groupName, setGroupName] = useState("");
  const [sel, setSel] = useState([]);
  const tog = id => setSel(p => p.includes(id) ? p.filter(n => n !== id) : [...p, id]);
  const ok = groupName.trim() && sel.length > 0;
  const colors = ["#c084fc", "#f472b6", "#fb923c", "#34d399", "#3b82f6", "#f59e0b"];

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 50, background: "rgba(59,7,100,0.3)", backdropFilter: "blur(8px)", display: "flex", alignItems: "flex-end" }}>
      <div style={{ width: "100%", background: "white", borderRadius: "24px 24px 0 0", padding: 24, maxHeight: "88%", overflowY: "auto", animation: "slideUp 0.3s ease-out" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#3b0764" }}>{t.newGroup}</h3>
          <button onClick={onClose} style={{ background: "#f3e8ff", border: "none", borderRadius: "50%", width: 30, height: 30, cursor: "pointer", color: "#7c3aed", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
        </div>
        <input value={groupName} onChange={e => setGroupName(e.target.value)} placeholder={t.groupName} style={{ width: "100%", padding: "12px 16px", borderRadius: 16, border: "2px solid #ede9fe", background: "#faf5ff", color: "#3b0764", fontSize: 14, outline: "none", marginBottom: 14, boxSizing: "border-box" }} />
        <p style={{ fontSize: 12, fontWeight: 700, color: "#7c3aed", margin: "0 0 8px" }}>{t.addFriends}</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
          {DMS.map(f => (
            <button key={f.id} onClick={() => tog(f.id)} style={{ padding: "8px 14px", borderRadius: 20, border: "none", cursor: "pointer", background: sel.includes(f.id) ? "linear-gradient(135deg,#a78bfa,#c084fc)" : "white", outline: sel.includes(f.id) ? "none" : "2px solid #ede9fe", color: sel.includes(f.id) ? "white" : "#3b0764", fontSize: 13, fontWeight: 500 }}>{getEmoji(f.id)} {getName(f.id)}</button>
          ))}
        </div>
        <button disabled={!ok} onClick={() => {
          const color = colors[Math.floor(Math.random() * colors.length)];
          onCreate({ id: "g" + Date.now(), name: groupName, emoji: "👥", members: sel, lastMsg: "Group created!", time: "now", unread: 0, color });
          onClose();
        }} style={{ width: "100%", padding: 14, borderRadius: 16, border: "none", background: ok ? "linear-gradient(135deg,#a78bfa,#f472b6)" : "#e9d5ff", color: "white", fontSize: 15, fontWeight: 700, cursor: "pointer", opacity: ok ? 1 : 0.5 }}>{t.createGroup}</button>
      </div>
    </div>
  );
}

/* ── Main App ─────────────────────────────────────────── */

export default function Sparkly() {
  const [tab, setTab] = useState("chats");
  const [activeChat, setActiveChat] = useState(null);
  const [activePlan, setActivePlan] = useState(null);
  const [filter, setFilter] = useState("all");
  const [showNP, setShowNP] = useState(false);
  const [showNG, setShowNG] = useState(false);
  const [groups, setGroups] = useState(GROUPS);
  const [plans, setPlans] = useState(INIT_PLANS);
  const [cn, setCn] = useState({});
  const [ce, setCe] = useState({});
  const [profile, setProfile] = useState({ name: "Selma", username: "@selma_sparkles", emoji: "🌟" });
  const [myStatuses, setMyStatuses] = useState([]);
  const [searchQ, setSearchQ] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [lang, setLang] = useState("en");
  const [blockedIds, setBlockedIds] = useState(new Set());

  const toggleBlock = id => setBlockedIds(p => { const n = new Set(p); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const t = TR[lang] || TR.en;
  const getName = id => cn[id] || DMS.find(d => d.id === id)?.name || groups.find(g => g.id === id)?.name || id;
  const getEmoji = id => ce[id] || DMS.find(d => d.id === id)?.emoji || groups.find(g => g.id === id)?.emoji || "✨";
  const navTabs = [{ id: "chats", icon: "💬", label: t.chats }, { id: "status", icon: "⭕", label: t.status }, { id: "plans", icon: "🗓️", label: t.plans }, { id: "profile", icon: "👤", label: t.me }];
  const filters = [{ id: "all", label: t.all }, { id: "dms", label: t.friends }, { id: "groups", label: t.groups }];
  const totalUnread = [...DMS, ...groups].reduce((s, c) => s + (c.unread || 0), 0);

  const shell = ch => (
    <div style={{ width: "100%", maxWidth: 390, margin: "0 auto", height: "100dvh", maxHeight: "100dvh", background: "#faf5ff", fontFamily: "'Nunito',sans-serif", borderRadius: 0, overflow: "hidden", position: "relative" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap');@keyframes slideUp{from{transform:translateY(100%)}to{transform:translateY(0)}}@keyframes popIn{from{transform:scale(0.9);opacity:0}to{transform:scale(1);opacity:1}}*{box-sizing:border-box}::-webkit-scrollbar{width:0}body{margin:0;overflow:hidden}`}</style>
      {ch}
    </div>
  );

  return (
    <LangCtx.Provider value={{ t, lang }}>
      {activeChat ? shell(<ChatView chat={activeChat} onBack={() => setActiveChat(null)} getName={getName} getEmoji={getEmoji} onRename={(id, n) => setCn(p => ({ ...p, [id]: n }))} onChangeEmoji={(id, e) => setCe(p => ({ ...p, [id]: e }))} blocked={blockedIds.has(activeChat.id)} onBlock={toggleBlock} />) :
        activePlan ? shell(<PlanDetail plan={activePlan} onBack={() => setActivePlan(null)} getName={getName} getEmoji={getEmoji} />) :

        <div style={{ width: "100%", maxWidth: 390, margin: "0 auto", height: "100dvh", maxHeight: "100dvh", background: "linear-gradient(180deg,#faf5ff 0%,#fdf4ff 30%,#fff1f2 60%,#faf5ff 100%)", color: "#3b0764", fontFamily: "'Nunito',sans-serif", display: "flex", flexDirection: "column", borderRadius: 0, overflow: "hidden", position: "relative" }}>
          <style>{`@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap');@keyframes gradientShift{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}@keyframes slideUp{from{transform:translateY(100%)}to{transform:translateY(0)}}@keyframes popIn{from{transform:scale(0.9);opacity:0}to{transform:scale(1);opacity:1}}*{box-sizing:border-box}::-webkit-scrollbar{width:0}body{margin:0;overflow:hidden}`}</style>

          {/* Header */}
          <div style={{ padding: "20px 20px 0" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, letterSpacing: -0.5, background: "linear-gradient(135deg,#7c3aed,#c026d3,#f472b6)", backgroundSize: "200% 200%", animation: "gradientShift 3s ease infinite", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Sparkly ✨</h1>
              <div style={{ display: "flex", gap: 8 }}>
                <div onClick={() => { setShowSearch(!showSearch); if (showSearch) setSearchQ(""); }} style={{ width: 36, height: 36, borderRadius: "50%", background: showSearch ? "#e9d5ff" : "#f3e8ff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, cursor: "pointer" }}>🔍</div>
                {tab === "chats" && <div onClick={() => setShowNG(true)} style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#a78bfa,#f472b6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, cursor: "pointer", color: "white" }}>+</div>}
                {tab === "plans" && <div onClick={() => setShowNP(true)} style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#a78bfa,#f472b6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, cursor: "pointer", color: "white" }}>+</div>}
              </div>
            </div>
            {tab === "chats" && <>
              {showSearch && <div style={{ marginBottom: 12 }}><input value={searchQ} onChange={e => setSearchQ(e.target.value)} autoFocus placeholder={t.search} style={{ width: "100%", padding: "10px 16px", borderRadius: 16, border: "2px solid #c084fc", background: "white", color: "#3b0764", fontSize: 14, outline: "none", boxSizing: "border-box" }} /></div>}
              {totalUnread > 0 && !showSearch && <div style={{ padding: "10px 16px", borderRadius: 16, marginBottom: 14, background: "linear-gradient(135deg,rgba(167,139,250,0.12),rgba(244,114,182,0.08))", border: "1px solid #ede9fe", display: "flex", alignItems: "center", gap: 10 }}><span style={{ fontSize: 18 }}>💬</span><span style={{ fontSize: 13, color: "#6b21a8", fontWeight: 600 }}>{totalUnread} {t.newMsgs}</span></div>}
              <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                {filters.map(f => (
                  <button key={f.id} onClick={() => setFilter(f.id)} style={{ padding: "8px 18px", borderRadius: 20, border: filter === f.id ? "none" : "2px solid #ede9fe", background: filter === f.id ? "linear-gradient(135deg,#a78bfa,#c084fc)" : "white", color: filter === f.id ? "white" : "#6b21a8", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>{f.label}</button>
                ))}
              </div>
            </>}
          </div>

          {/* Content */}
          <div style={{ flex: 1, overflowY: "auto", padding: "0 16px 16px" }}>
            {tab === "chats" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {(filter === "groups" ? groups : filter === "dms" ? DMS : [...DMS, ...groups].sort((a, b) => {
                  const tt = ["2m", "5m", "15m", "30m", "1h", "2h", "3h"];
                  return tt.indexOf(a.time) - tt.indexOf(b.time);
                })).filter(chat => !searchQ || getName(chat.id).toLowerCase().includes(searchQ.toLowerCase())).map(chat => {
                  const isG = "members" in chat;
                  return (
                    <div key={chat.id} onClick={() => { setActiveChat(chat); setShowSearch(false); setSearchQ(""); }} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 8px", borderRadius: 16, cursor: "pointer", background: chat.unread ? "rgba(192,132,252,0.08)" : "transparent" }}>
                      <div style={{ position: "relative" }}>
                        <div style={{ width: 48, height: 48, borderRadius: isG ? 16 : "50%", background: isG ? `linear-gradient(135deg,${chat.color}33,${chat.color}15)` : "linear-gradient(135deg,#f3e8ff,#fce7f3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, border: isG ? `2px solid ${chat.color}44` : "none", overflow: "hidden" }}>
                          {(() => { const v = getEmoji(chat.id); return (typeof v === "string" && (v.startsWith("blob:") || v.startsWith("data:"))) ? <img src={v} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : v; })()}
                        </div>
                        {!isG && chat.online && <div style={{ position: "absolute", bottom: 1, right: 1, width: 10, height: 10, borderRadius: "50%", background: "#34d399", border: "2px solid white" }} />}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ fontWeight: chat.unread ? 700 : 500, fontSize: 15, color: "#3b0764" }}>{getName(chat.id)}</span>
                          <span style={{ fontSize: 11, color: "#a78bfa" }}>{chat.time}</span>
                        </div>
                        {isG && <p style={{ margin: 0, fontSize: 11, color: "#c084fc", marginBottom: 1 }}>{chat.members.length + 1} {t.members}</p>}
                        <p style={{ margin: 0, fontSize: 13, color: chat.unread ? "#6b21a8" : "#a1a1aa", fontWeight: chat.unread ? 500 : 400, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{chat.lastMsg}</p>
                      </div>
                      {chat.unread > 0 && <div style={{ minWidth: 22, height: 22, borderRadius: 11, padding: "0 6px", background: isG ? `linear-gradient(135deg,${chat.color},${chat.color}cc)` : "linear-gradient(135deg,#a78bfa,#f472b6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "white" }}>{chat.unread}</div>}
                    </div>
                  );
                })}
                {searchQ && (filter === "groups" ? groups : filter === "dms" ? DMS : [...DMS, ...groups]).filter(c => getName(c.id).toLowerCase().includes(searchQ.toLowerCase())).length === 0 && (
                  <div style={{ textAlign: "center", padding: 24, color: "#a78bfa" }}>
                    <span style={{ fontSize: 32 }}>🔍</span>
                    <p style={{ fontSize: 14, fontWeight: 600, margin: "8px 0 0" }}>{t.noResults}</p>
                  </div>
                )}
              </div>
            )}
            {tab === "status" && <StatusTab getName={getName} getEmoji={getEmoji} profile={profile} myStatuses={myStatuses} friendStatuses={FRIEND_STATUSES} onPostStatus={s => setMyStatuses(p => [s, ...p])} />}
            {tab === "plans" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <p style={{ fontSize: 12, fontWeight: 700, color: "#7c3aed", margin: "4px 0 0" }}>{t.upcoming}</p>
                {plans.map(plan => (
                  <div key={plan.id} onClick={() => setActivePlan(plan)} style={{ padding: 16, borderRadius: 20, cursor: "pointer", background: `linear-gradient(135deg,${plan.color}15,${plan.color}08)`, border: `1px solid ${plan.color}33` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 48, height: 48, borderRadius: 16, background: `linear-gradient(135deg,${plan.color}33,${plan.color}15)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{plan.emoji}</div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 15, color: "#3b0764" }}>{plan.title}</div>
                        <div style={{ fontSize: 12, color: "#7c3aed" }}>{plan.date} at {plan.time}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {tab === "profile" && <ProfileTab profile={profile} onUpdate={setProfile} planCount={plans.length} lang={lang} setLang={setLang} />}
          </div>

          {/* Bottom Nav */}
          <div style={{ display: "flex", justifyContent: "space-around", padding: "6px 0 10px", borderTop: "1px solid #f3e8ff", background: "rgba(255,255,255,0.9)" }}>
            {navTabs.map(nt => (
              <button key={nt.id} onClick={() => setTab(nt.id)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, padding: "4px 10px", opacity: tab === nt.id ? 1 : 0.4, transform: tab === nt.id ? "scale(1.1)" : "scale(1)", transition: "all 0.2s" }}>
                <span style={{ fontSize: 20 }}>{nt.icon}</span>
                <span style={{ fontSize: 9, fontWeight: 600, color: "#6b21a8" }}>{nt.label}</span>
              </button>
            ))}
          </div>

          {showNP && <SheetNewPlan onClose={() => setShowNP(false)} onCreate={p => setPlans([p, ...plans])} getName={getName} getEmoji={getEmoji} />}
          {showNG && <SheetNewGroup onClose={() => setShowNG(false)} onCreate={g => setGroups([g, ...groups])} getName={getName} getEmoji={getEmoji} />}
        </div>
      }
    </LangCtx.Provider>
  );
}
