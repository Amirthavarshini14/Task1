const supabase = supabase.createClient(
  'https://your-project-id.supabase.co',   // <-- replace this
  'your-anon-key'                          // <-- replace this
);

// Auth status check
supabase.auth.onAuthStateChange((_event, session) => {
  if (session) {
    document.getElementById('form').style.display = 'block';
    loadItineraries();
  } else {
    document.getElementById('form').style.display = 'none';
  }
});

async function signUp() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  await supabase.auth.signUp({ email, password });
}

async function signIn() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  await supabase.auth.signInWithPassword({ email, password });
}

async function signOut() {
  await supabase.auth.signOut();
}

async function saveItinerary() {
  const user = (await supabase.auth.getUser()).data.user;
  await supabase.from('itineraries').insert([{
    user_id: user.id,
    title: document.getElementById('title').value,
    destination: document.getElementById('destination').value,
    start_date: document.getElementById('start').value,
    end_date: document.getElementById('end').value,
    notes: document.getElementById('notes').value
  }]);
  loadItineraries();
}

async function loadItineraries() {
  const { data } = await supabase.from('itineraries').select('*');
  const list = document.getElementById('itineraries');
  list.innerHTML = '';
  data.forEach(it => {
    const item = document.createElement('li');
    item.textContent = `${it.title} - ${it.destination} (${it.start_date} to ${it.end_date})`;
    list.appendChild(item);
  });
}
