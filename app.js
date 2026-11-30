/* EducSex Villa Victoria - aplicación demostrativa */
const $ = (selector) => document.querySelector(selector);
const config = window.EDUCSEX_SUPABASE || {};
let supabaseClient = null;
if (config.url && config.anonKey && window.supabase) {
  supabaseClient = window.supabase.createClient(config.url, config.anonKey);
}

const myths = [
  ["“La educación sexual provoca que los adolescentes inicien su vida sexual.”","La educación sexual integral brinda información para tomar decisiones responsables, reconocer derechos y prevenir riesgos.","REALIDAD"],
  ["“El embarazo adolescente no afecta los estudios.”","Puede dificultar la continuidad escolar y modificar planes personales. El acompañamiento familiar, escolar y de salud es importante.","REALIDAD"],
  ["“Puedo confiar en cualquier consejo que aparece en redes sociales.”","No toda publicación es correcta. Verifica la información con instituciones de salud y fuentes oficiales.","MITO"],
  ["“Los adolescentes tienen derecho a recibir información de salud.”","Las y los adolescentes deben recibir orientación clara, respetuosa y adecuada, además de conocer los servicios disponibles.","REALIDAD"],
  ["“Pedir orientación significa que ya tengo un problema.”","Resolver dudas es una forma de prevención y autocuidado. Se puede acudir a personal de salud sin esperar a tener una emergencia.","MITO"],
  ["“Todas las personas viven las mismas consecuencias ante un embarazo temprano.”","Las circunstancias personales, familiares, económicas y escolares son distintas; cada situación requiere apoyo sin prejuicios.","MITO"]
];
const mythGrid = $("#mythGrid");
myths.forEach(([statement, explanation, label]) => {
  const col = document.createElement("div"); col.className = "col-md-6 col-lg-4";
  col.innerHTML = `<article class="myth-card" tabindex="0"><span class="myth-tag">${label}</span><h3>${statement}</h3><p class="d-none">${explanation}</p><small class="text-success fw-semibold">Toca para ver la explicación</small></article>`;
  const card = col.querySelector(".myth-card");
  const toggle = () => { const p=card.querySelector("p"); p.classList.toggle("d-none"); card.querySelector("small").textContent=p.classList.contains("d-none")?"Toca para ver la explicación":"Ocultar explicación"; };
  card.addEventListener("click", toggle); card.addEventListener("keydown", e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();toggle();}});
  mythGrid.appendChild(col);
});

const questions = [
  {q:"¿Cuál es una fuente adecuada para verificar estadísticas oficiales?",a:["Una publicación sin autor","INEGI o Secretaría de Salud","Un comentario anónimo"],correct:1,why:"Las estadísticas deben verificarse en fuentes institucionales y citar año e indicador."},
  {q:"¿Qué se debe hacer ante una duda de salud?",a:["Consultar a personal de salud","Seguir cualquier consejo de redes","Ignorarla siempre"],correct:0,why:"El personal de salud puede brindar orientación individual y confiable."},
  {q:"¿Qué significa recibir orientación sin discriminación?",a:["Que solo algunas personas pueden preguntar","Que todas las personas merecen trato digno","Que no se puede pedir privacidad"],correct:1,why:"La atención debe ser respetuosa, confidencial conforme a la normativa y sin discriminación."},
  {q:"¿Para qué sirve el cuestionario de EducSex?",a:["Para diagnosticar enfermedades","Para sustituir al médico","Para repasar conocimientos del sitio"],correct:2,why:"Es una herramienta educativa de repaso, no una evaluación médica."},
  {q:"¿Qué dato debe acompañar una estadística local?",a:["Año, indicador y fuente","Solo una cifra","Una opinión personal"],correct:0,why:"El dato debe poder verificarse mediante su fuente y periodo de referencia."}
];
const quizQuestions = $("#quizQuestions");
questions.forEach((item,i)=>{
  const wrap=document.createElement("div");wrap.className="question";
  wrap.innerHTML=`<h3>${i+1}. ${item.q}</h3>`+item.a.map((answer,j)=>`<label><input type="radio" name="q${i}" value="${j}" required> ${answer}</label>`).join("");
  quizQuestions.appendChild(wrap);
});
$("#quizForm").addEventListener("submit",e=>{
  e.preventDefault();let score=0;const feedback=[];
  questions.forEach((q,i)=>{const selected=document.querySelector(`input[name="q${i}"]:checked`);if(selected&&Number(selected.value)===q.correct)score++;feedback.push(`${i+1}. ${selected&&Number(selected.value)===q.correct?"Correcto":"Repasa"}: ${q.why}`);});
  $("#quizResult").innerHTML=`Resultado: ${score} de ${questions.length} respuestas correctas.<br><span class="fw-normal">${feedback.join("<br>")}</span>`;
});

function addMessage(text, type){const el=document.createElement("div");el.className=`message ${type}-message`;el.textContent=text;$("#chatMessages").appendChild(el);$("#chatMessages").scrollTop = $("#chatMessages").scrollHeight;}
function getGuidance(message){
  const m=message.toLowerCase();
  if(/embaraz|prueba|retraso/.test(m)) return "Si existe la posibilidad de embarazo o tienes un retraso, una prueba y la orientación de personal de salud pueden ayudarte a aclarar la situación. Acude a un centro de salud; evita automedicarte. Si te sientes en riesgo o bajo presión, busca apoyo de una persona adulta de confianza.";
  if(/derecho|confiden|privac|discrimin/.test(m)) return "Tienes derecho a recibir información clara, trato digno y orientación sin discriminación. Pregunta en tu unidad de salud cómo se protege la privacidad de la atención para adolescentes.";
  if(/mito|realidad|informaci|fuente/.test(m)) return "Comprueba la información en fuentes oficiales como la Secretaría de Salud, IMSS-Bienestar e INEGI. Revisa la fecha, el lugar y el indicador antes de compartir una cifra.";
  if(/centro|cl[ií]nica|salud|doctor|m[eé]dic/.test(m)) return "Puedes localizar unidades de salud en la sección “Centros de salud”. Confirma directamente los horarios y servicios. Si es una situación urgente, acude a los servicios de emergencia de tu localidad.";
  if(/m[eí]todo|preven|anticon/.test(m)) return "Los servicios de salud pueden explicar los métodos anticonceptivos disponibles, su uso correcto y cuál puede ser adecuado para cada persona. Solicita información a personal capacitado y no te bases únicamente en comentarios de internet.";
  return "Puedo orientarte de manera general sobre derechos sexuales y reproductivos, embarazo adolescente, prevención, mitos y realidades o búsqueda de centros de salud. Para una situación personal, consulta a profesionales de salud y evita compartir datos que te identifiquen.";
}
$("#chatForm").addEventListener("submit",e=>{e.preventDefault();const input=$("#chatInput");const value=input.value.trim();if(!value)return;addMessage(value,"user");input.value="";setTimeout(()=>addMessage(getGuidance(value),"bot"),250);});

$("#locateBtn").addEventListener("click",()=>{
  const status=$("#locationStatus");
  if(!navigator.geolocation){status.textContent="Tu navegador no permite geolocalización. Usa la búsqueda de centros en Villa Victoria.";return;}
  status.textContent="Solicitando permiso de ubicación...";
  navigator.geolocation.getCurrentPosition(pos=>{
    const {latitude:lat,longitude:lon}=pos.coords;
    const delta=.035;const bbox=[lon-delta,lat-delta,lon+delta,lat+delta].join("%2C");
    $("#mapFrame").src=`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`;
    status.textContent="Mapa centrado en la ubicación compartida. Tu ubicación no se guarda en esta página.";
    const link=document.createElement("a");link.href=`https://www.openstreetmap.org/#map=14/${lat}/${lon}`;link.target="_blank";link.rel="noopener";link.textContent="Abrir mapa completo";link.className="d-block mt-2";
    status.appendChild(document.createElement("br"));status.appendChild(link);
  },()=>{status.textContent="No se obtuvo la ubicación. Puedes buscar centros por localidad con el botón de búsqueda.";},{enableHighAccuracy:false,timeout:10000});
});

const loginModal = window.bootstrap ? new bootstrap.Modal($("#loginModal")) : null;
$("#openLogin").addEventListener("click",()=>loginModal?.show());
const demoUsers={"usuario@educsex.mx":{password:"EducSex2026",role:"usuario",name:"Usuario de demostración"},"admin@educsex.mx":{password:"EducSex2026",role:"admin",name:"Administrador de demostración"}};
let currentUser=null;
async function signIn(email,password){
  if(supabaseClient){
    const {data,error}=await supabaseClient.auth.signInWithPassword({email,password});
    if(error)throw error;
    const {data:profile}=await supabaseClient.from("profiles").select("full_name,role").eq("id",data.user.id).single();
    return {email,role:profile?.role||"usuario",name:profile?.full_name||email};
  }
  const user=demoUsers[email.toLowerCase()];
  if(!user||user.password!==password)throw new Error("Correo o contraseña incorrectos.");
  return {email,role:user.role,name:user.name};
}
$("#loginForm").addEventListener("submit",async e=>{
  e.preventDefault();const msg=$("#loginMessage");msg.textContent="Validando acceso...";
  try{currentUser=await signIn($("#email").value.trim(),$("#password").value);msg.textContent=`Bienvenido. Rol: ${currentUser.role}.`;renderDashboard(currentUser.role);setTimeout(()=>loginModal?.hide(),500);}
  catch(err){msg.textContent=err.message||"No fue posible iniciar sesión.";}
});
function renderDashboard(role){
  const dash=$("#dashboard");dash.classList.remove("d-none");
  if(role==="admin"){
    dash.innerHTML=`<h3>Panel de administrador</h3><p>Sesión: ${currentUser?.name||"Administrador"}</p><ul><li>Revisar y actualizar información institucional con fuentes verificables.</li><li>Agregar estadísticas solo con año, indicador, fuente y enlace oficial.</li><li>Verificar los datos de los centros de salud antes de publicarlos.</li><li>Gestionar perfiles y contenidos desde Supabase cuando la conexión esté configurada.</li></ul><p class="small-note">La versión local no almacena datos administrativos ni permite modificar registros. La gestión real requiere configurar Supabase y sus políticas de seguridad.</p><button class="btn btn-outline-green" id="logoutBtn">Cerrar sesión</button>`;
  }else{
    dash.innerHTML=`<h3>Panel de usuario</h3><p>Sesión: ${currentUser?.name||"Usuario"}</p><ul><li>Consultar información sobre derechos y bienestar.</li><li>Explorar mitos y realidades.</li><li>Usar el chat de orientación automatizado.</li><li>Responder el cuestionario y revisar la retroalimentación.</li></ul><button class="btn btn-outline-green" id="logoutBtn">Cerrar sesión</button>`;
  }
  $("#logoutBtn").addEventListener("click",async()=>{if(supabaseClient)await supabaseClient.auth.signOut();currentUser=null;dash.classList.add("d-none");dash.innerHTML="";});
}
$("#userPanelBtn").addEventListener("click",()=>{if(currentUser?.role==="usuario")renderDashboard("usuario");else loginModal?.show();});
$("#adminPanelBtn").addEventListener("click",()=>{if(currentUser?.role==="admin")renderDashboard("admin");else loginModal?.show();});
