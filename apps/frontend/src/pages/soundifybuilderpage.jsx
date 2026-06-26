import { useState, useEffect, useCallback, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../api'

const LIGHT = `
.sf-wrap {
  --sf-bg:        #f4f6fb;
  --sf-surface:   #ffffff;
  --sf-surface2:  #f0f2f8;
  --sf-border:    #e2e6f0;
  --sf-border2:   #cdd3e0;
  --sf-primary:   #8b5cf6;
  --sf-primary-d: #7c3aed;
  --sf-primary-g: rgba(139,92,246,0.15);
  --sf-success:   #16a34a;
  --sf-danger:    #dc2626;
  --sf-text:      #1e1e2e;
  --sf-text2:     #64657a;
  --sf-text3:     #9899ae;
  --sf-shadow:    0 2px 12px rgba(0,0,0,0.08);
  --sf-shadow-md: 0 4px 24px rgba(0,0,0,0.10);
  --sf-radius:    12px;
  --sf-radius-sm: 8px;
  font-family: 'DM Sans', sans-serif;
  background: var(--sf-bg);
  color: var(--sf-text);
  min-height: 100vh;
}
.sf-wrap *, .sf-wrap *::before, .sf-wrap *::after { box-sizing: border-box; }
.sf-wrap input:not([type=checkbox]):not([type=file]):not([type=color]):not([type=range]),
.sf-wrap select, .sf-wrap textarea {
  width: 100%; font-family: inherit; font-size: 14px;
  background: var(--sf-surface); border: none; border-bottom: 1.5px solid var(--sf-border);
  border-radius: 8px; color: var(--sf-text); padding: 10px 12px 8px; outline: none; transition: border-color .18s;
}
.sf-wrap input:not([type=checkbox]):not([type=file]):not([type=color]):not([type=range]):focus,
.sf-wrap select:focus, .sf-wrap textarea:focus { border-bottom-color: #8b5cf6; border-bottom-width: 2px; }
.sf-wrap select option { background: #fff; color: #1e1e2e; }
.sf-btn { display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; font-size: 13px; font-weight: 600; border-radius: var(--sf-radius-sm); border: none; cursor: pointer; transition: all .15s; white-space: nowrap; font-family: inherit; }
.sf-btn:disabled { opacity: .5; cursor: not-allowed; }
.sf-btn-primary { background: var(--sf-primary); color: #fff; }
.sf-btn-primary:not(:disabled):hover { background: var(--sf-primary-d); transform: translateY(-1px); box-shadow: 0 4px 12px var(--sf-primary-g); }
.sf-btn-ghost { background: var(--sf-surface); color: var(--sf-text2); border: 1.5px solid var(--sf-border); }
.sf-btn-ghost:not(:disabled):hover { border-color: var(--sf-primary); color: var(--sf-primary); }
.sf-btn-danger { background: #fee2e2; color: var(--sf-danger); border: 1.5px solid #fecaca; }
.sf-btn-danger:not(:disabled):hover { background: #fecaca; }
.sf-btn-sm { padding: 5px 10px; font-size: 12px; }
.sf-card { background: var(--sf-surface); border: 1.5px solid var(--sf-border); border-radius: var(--sf-radius); box-shadow: var(--sf-shadow); }
.sf-label { font-size: 11px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--sf-text2); margin-bottom: 4px; display: block; }
.sf-section-title { font-size: 12px; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: var(--sf-primary); margin-bottom: 12px; display: flex; align-items: center; gap: 6px; }
.sf-tabs { display: flex; border-bottom: 2px solid var(--sf-border); margin-bottom: 24px; gap: 0; overflow-x: auto; }
.sf-tab { padding: 10px 18px; font-size: 13px; font-weight: 600; border: none; background: none; cursor: pointer; color: var(--sf-text2); border-bottom: 2px solid transparent; margin-bottom: -2px; transition: color .15s; white-space: nowrap; font-family: inherit; }
.sf-tab.active { color: #8b5cf6; border-bottom-color: #8b5cf6; }
.sf-tab:hover:not(.active) { color: var(--sf-text); }
.sf-fg { display: flex; flex-direction: column; gap: 4px; flex: 1; min-width: 120px; }
.sf-thumb { height: 44px; width: auto; border-radius: 6px; border: 1px solid var(--sf-border); object-fit: contain; background: #f9f9f9; }
@keyframes sf-slide-in { from { opacity:0; transform:translateX(20px) } to { opacity:1; transform:none } }
.sf-toast { position: fixed; bottom: 24px; right: 24px; z-index: 9999; padding: 12px 18px; border-radius: 10px; color: #fff; font-weight: 600; font-size: 13px; box-shadow: 0 8px 24px rgba(0,0,0,.15); animation: sf-slide-in .22s ease; font-family: 'DM Sans',sans-serif; max-width: 320px; }
.sf-song-card { background: var(--sf-surface); border: 1.5px solid var(--sf-border); border-radius: var(--sf-radius); padding: 16px; margin-bottom: 12px; }
.sf-correct-badge { display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 10px; font-weight: 700; background: #dcfce7; color: #16a34a; text-transform: uppercase; }
.sf-correct-btn { display: inline-flex; align-items: center; gap: 4px; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; border: 1.5px solid var(--sf-border); background: var(--sf-surface); color: var(--sf-text2); cursor: pointer; transition: all .15s; white-space: nowrap; font-family: inherit; flex-shrink: 0; }
.sf-correct-btn:hover { border-color: var(--sf-primary); color: var(--sf-primary); }
.sf-correct-btn.active { background: #dcfce7; border-color: #22c55e; color: #16a34a; }
.sf-opt-row { display: flex; gap: 8px; align-items: flex-end; margin-bottom: 10px; }
.sf-opt-row .sf-fg { flex: 1; min-width: 0; }
.sf-opt-block { margin-bottom: 10px; padding: 10px 12px; border-radius: 8px; border: 1.5px solid var(--sf-border); background: var(--sf-surface); transition: all .15s; }
.sf-opt-block.is-correct { border-color: #22c55e; background: #f0fdf4; border-width: 2px; }
.sf-mark-btn { display: inline-flex; align-items: center; gap: 5px; padding: 5px 12px; border-radius: 6px; font-size: 11px; font-weight: 700; border: 1.5px solid var(--sf-border); background: var(--sf-surface2); color: var(--sf-text3); cursor: pointer; transition: all .15s; font-family: inherit; margin-top: 6px; }
.sf-mark-btn:hover { border-color: var(--sf-primary); color: var(--sf-primary); }
.sf-mark-btn.active { background: #dcfce7; border-color: #22c55e; color: #16a34a; }
`

function ImageUpload({ label, url, onFile, onClear }) {
  const ref = useRef()
  return (
    <div style={{ width:'100%', display:'flex', flexDirection:'column', alignItems:'center', textAlign:'center' }}>
      {label && <span className="sf-label">{label}</span>}
      <input type="file" ref={ref} accept="image/png,image/jpeg,image/jpg,image/gif,image/webp" style={{ display:'none' }} onChange={e => { const f=e.target.files[0]; if(f) onFile(f) }} />
      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:10, width:'100%', marginTop:6 }}>
        <button className="sf-btn sf-btn-ghost sf-btn-sm" type="button" onClick={() => ref.current.click()}>Upload</button>
        {url && (
          <div style={{ width:'100%', maxWidth:240, display:'flex', flexDirection:'column', alignItems:'center', gap:8 }}>
            <img src={url} className="sf-thumb" alt="" style={{ width:'100%', height:112, objectFit:'contain', display:'block' }} />
            <button className="sf-btn sf-btn-danger sf-btn-sm" type="button" onClick={onClear}>Remove</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function SoundifyBuilderPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [game, setGame] = useState(null)
  const [settings, setSettings] = useState({})
  const [emailTemplate, setEmailTemplate] = useState({})
  const [formFields, setFormFields] = useState([])
  const [sounds, setSounds] = useState([])
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState(null)
  const [activeTab, setActiveTab] = useState('display')
  const [toast, setToast] = useState(null)
  const [saving, setSaving] = useState(false)
  const [savingForm, setSavingForm] = useState(false)
  const [editingName, setEditingName] = useState(false)
  const [nameInput, setNameInput] = useState('')
  const [soundUploading, setSoundUploading] = useState(false)
  const [slugInput, setSlugInput] = useState('')
  const soundUploadRef = useRef()
  const songFileRef = useRef()

  const [newSong, setNewSong] = useState({ song_title:'', option_1:'', option_2:'', option_3:'', option_4:'', correct_option: 1 })
  const [addingSong, setAddingSong] = useState(false)
  const [editingSong, setEditingSong] = useState(null)

  const showToast = (msg, type = 'success') => setToast({ msg, type })

  const ToastComp = ({ msg, type, onClose }) => {
    useEffect(() => { const t = setTimeout(onClose, 3200); return () => clearTimeout(t) }, [onClose])
    return (
      <div className="sf-toast" style={{ background: type === 'success' ? '#16a34a' : '#dc2626' }} onClick={onClose}>
        {msg}
      </div>
    )
  }

  const loadData = useCallback(async () => {
    setLoading(true)
    setFetchError(null)
    try {
      const [sfRes, gameRes, soundRes, songRes] = await Promise.all([
        api.get(`/soundify/${id}/settings`),
        api.get(`/games/${id}`),
        api.get(`/sounds/games/${id}/sounds`),
        api.get(`/soundify/${id}/songs`)
      ])
      if (gameRes.data.game) {
        setGame(gameRes.data.game)
        setFormFields(gameRes.data.game.formFields || [])
        setEmailTemplate(gameRes.data.game.emailTemplate || {})
        setSlugInput(gameRes.data.game.slug || '')
      }
      if (sfRes.data.settings) {
        setSettings(sfRes.data.settings)
      }
      setSounds(soundRes.data.sounds || [])
      setSongs(songRes.data.songs || [])
    } catch (err) {
      setFetchError(err.message || 'Failed to load')
    }
    setLoading(false)
  }, [id])

  useEffect(() => { loadData() }, [loadData])

  const setS = (k, v) => setSettings(prev => ({ ...prev, [k]: v }))

  const saveGameName = async () => {
    if (!nameInput.trim()) return
    try {
      await api.put(`/games/${id}`, { name: nameInput.trim() })
      setGame(prev => ({ ...prev, name: nameInput.trim() }))
      showToast('Game name saved')
    } catch { showToast('Error saving name', 'error') }
    setEditingName(false)
  }

  const slugify = s => s.toString().toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]+/g, '').replace(/\-\-+/g, '-').replace(/^-+/, '').replace(/-+$/, '')

  const saveSlug = async () => {
    const cleanSlug = slugify(slugInput) || slugify(game?.name) || 'game'
    try {
      await api.put(`/games/${id}`, { slug: cleanSlug })
      setGame(prev => ({ ...prev, slug: cleanSlug }))
      setSlugInput(cleanSlug)
      showToast('Slug saved')
    } catch { showToast('Error saving slug', 'error') }
  }

  const uploadSound = async e => {
    const file = e.target.files[0]; if (!file) return
    const allowed = ['audio/mpeg','audio/mp3','audio/wav','audio/ogg','audio/x-wav','audio/wave']
    if (!allowed.includes(file.type) && !file.name.match(/\.(mp3|wav|ogg)$/i)) {
      showToast('Only MP3, WAV, OGG allowed', 'error'); e.target.value=''; return
    }
    const fd = new FormData()
    fd.append('file', file)
    fd.append('name', file.name.replace(/\.[^.]+$/,''))
    fd.append('sound_type', 'custom')
    setSoundUploading(true)
    try {
      const res = await api.post(`/sounds/games/${id}/sounds`, fd)
      setSounds(prev => [res.data.sound, ...prev])
      showToast('Sound uploaded')
    } catch (err) { showToast('Error: '+(err.response?.data?.message||err.message), 'error') }
    setSoundUploading(false); e.target.value=''
  }

  const deleteSound = async s => {
    try { await api.delete(`/sounds/sounds/${s.id}`); setSounds(prev => prev.filter(x => x.id!==s.id)); showToast('Sound deleted') }
    catch { showToast('Error', 'error') }
  }

  const saveSettings = async () => {
    setSaving(true)
    try {
      const fd = new FormData()
      const fields = [
        'heading_1','heading_2','heading_3','description_text',
        'heading_1_color','heading_2_color','heading_3_color','description_color',
        'custom_win_msg','custom_lose_msg','try_again_btn_text','try_again_text_color','try_again_bg_color',
        'continue_btn_text','continue_btn_text_color','continue_btn_bg_color',
        'bg_color','primary_color','font_family','meta_description',
        'sound_correct_id','sound_wrong_id','win_sound_id','lose_sound_id',
        'terms_enabled','terms_text','terms_url',
        'start_button_text','start_button_text_color','start_button_bg_color',
        'thankyou_heading_text','thankyou_heading_color','thankyou_subtitle_text','thankyou_subtitle_color',
        'submit_btn_text','submit_btn_text_color','submit_btn_bg_color',
        'redirect_url','continue_now_btn_text','continue_now_btn_text_color','continue_now_btn_bg_color',
        'time_per_question','max_sound_replays'
      ]
      for (const f of fields) {
        let val = settings[f] ?? ''
        if (f === 'terms_enabled') val = Number(val) || 0
        if (f === 'time_per_question') val = Number(val) || 30
        if (f === 'max_sound_replays') val = Number(val) || 0
        fd.append(f, val)
      }
      if (settings._bgImageFile) fd.append('bg_image', settings._bgImageFile)
      else if (settings.bg_image_url) fd.append('bg_image_url', settings.bg_image_url)
      if (settings._tyBgImageFile) fd.append('thankyou_bg_image', settings._tyBgImageFile)
      else if (settings.thankyou_bg_image_url) fd.append('thankyou_bg_image_url', settings.thankyou_bg_image_url)
      if (settings._gameLogoFile) fd.append('game_logo', settings._gameLogoFile)
      else if (settings.game_logo_url !== undefined) fd.append('game_logo_url', settings.game_logo_url || '')
      if (settings._submitGifFile) fd.append('submit_confirm_gif', settings._submitGifFile)
      else if (settings.submit_confirm_gif_url !== undefined) fd.append('submit_confirm_gif_url', settings.submit_confirm_gif_url || '')
      await api.put(`/soundify/${id}/settings`, fd)
      showToast('Settings saved')
    } catch (err) {
      showToast('Error saving settings: ' + (err.response?.data?.message || err.message), 'error')
    }
    setSaving(false)
  }

  const addFormField = () => setFormFields([...formFields, { field_label:'New Field', field_type:'text', is_required:0, field_options:[] }])
  const removeFormField = i => { const f=[...formFields]; f.splice(i,1); setFormFields(f) }
  const updateFormField = (i,key,val) => { const f=[...formFields]; f[i]={ ...f[i],[key]:val }; setFormFields(f) }
  const saveFormFields = async () => {
    setSavingForm(true)
    try { await api.put(`/games/${id}/form-fields`, { fields: formFields }); showToast('Form fields saved') }
    catch { showToast('Error saving form fields', 'error') }
    setSavingForm(false)
  }

  const saveEmailTemplate = async () => {
    setSaving(true)
    try { await api.put(`/games/${id}/email-template`, emailTemplate); showToast('Email template saved') }
    catch { showToast('Error saving email template', 'error') }
    setSaving(false)
  }

  const handleAddSong = async () => {
    if (!newSong.song_title || !newSong.option_1 || !newSong.option_2 || !newSong.option_3 || !newSong.option_4) {
      showToast('Fill all song fields', 'error'); return
    }
    const fileInput = songFileRef.current
    const file = fileInput?.files?.[0]
    if (!file && !newSong._previewUrl) {
      showToast('Upload a song file', 'error'); return
    }
    if (file) {
      const dur = await new Promise(resolve => {
        const a = new Audio()
        a.src = URL.createObjectURL(file)
        a.onloadedmetadata = () => { URL.revokeObjectURL(a.src); resolve(a.duration) }
        a.onerror = () => { URL.revokeObjectURL(a.src); resolve(0) }
      })
      if (dur < 5) {
        showToast('Audio must be at least 5 seconds long', 'error'); return
      }
    }
    setAddingSong(true)
    try {
      const fd = new FormData()
      fd.append('song_title', newSong.song_title)
      fd.append('option_1', newSong.option_1)
      fd.append('option_2', newSong.option_2)
      fd.append('option_3', newSong.option_3)
      fd.append('option_4', newSong.option_4)
      fd.append('correct_option', newSong.correct_option)
      if (file) fd.append('song_file', file)
      const res = await api.post(`/soundify/${id}/songs`, fd)
      setSongs(prev => [...prev, res.data.song])
      setNewSong({ song_title:'', option_1:'', option_2:'', option_3:'', option_4:'', correct_option: 1 })
      if (fileInput) fileInput.value = ''
      showToast('Song added')
    } catch (err) { showToast('Error: '+(err.response?.data?.message||err.message), 'error') }
    setAddingSong(false)
  }

  const handleDeleteSong = async (song) => {
    try {
      const res = await api.delete(`/soundify/${id}/songs/${song.id}`)
      if (res.data.success) {
        setSongs(prev => prev.filter(s => s.id !== song.id))
        showToast('Song deleted')
      } else {
        showToast('Failed to delete song', 'error')
      }
    } catch (err) {
      showToast('Error: ' + (err.response?.data?.message || err.message), 'error')
    }
  }

  const TABS = [
    { id: 'display', label: 'Display & Content' },
    { id: 'songs', label: 'Songs' },
    { id: 'sounds', label: 'Sounds' },
    { id: 'thankyou', label: 'Thankyou Page' },
    { id: 'email', label: 'Email' },
    { id: 'settings', label: 'Settings' },
  ]

  const gameLink = game ? `${window.location.origin}/play/${game.slug}/${game.client_slug}` : ''

  if (loading) return (
    <div className="sf-wrap" style={{ display:'flex', alignItems:'center', justifyContent:'center', minHeight:'100vh' }}>
      <style>{LIGHT}</style>
      <div style={{ textAlign:'center', color:'var(--sf-text2)' }}>
        <div style={{ width:40,height:40,borderRadius:'50%',border:'3px solid #e2e6f0',borderTopColor:'#8b5cf6',animation:'spin .8s linear infinite',margin:'0 auto 16px' }} />
        Loading builder...
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    </div>
  )

  if (fetchError) return (
    <div className="sf-wrap" style={{ display:'flex', alignItems:'center', justifyContent:'center', minHeight:'100vh' }}>
      <style>{LIGHT}</style>
      <div style={{ textAlign:'center', maxWidth:400 }}>
        <div style={{ fontSize:48, marginBottom:12 }}>!</div>
        <h2 style={{ color:'var(--sf-danger)', marginBottom:8 }}>Builder Failed to Load</h2>
        <p style={{ color:'var(--sf-text2)', marginBottom:20 }}>{fetchError}</p>
        <div style={{ display:'flex', gap:8, justifyContent:'center' }}>
          <button className="sf-btn sf-btn-primary" onClick={loadData}>Retry</button>
          <button className="sf-btn sf-btn-ghost" onClick={() => navigate('/dashboard/games')}>Back to Games</button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="sf-wrap">
      <style>{LIGHT}</style>

      <div style={{ display:'grid', gridTemplateColumns:'1fr auto 1fr', background:'var(--sf-surface)', borderBottom:'1.5px solid var(--sf-border)', padding:'10px 28px', gap:'4px 20px', alignItems:'center', position:'sticky', top:0, zIndex:50, boxShadow:'0 1px 8px rgba(0,0,0,.06)' }}>
        <div style={{ display:'flex', gap:6, alignItems:'center', justifySelf:'start' }}>
          <button className="sf-btn sf-btn-ghost sf-btn-sm" onClick={() => navigate('/dashboard/games')} style={{ padding:'6px 8px', fontSize:16, lineHeight:1 }} title="Back to games">&larr;</button>
          <div>
            {editingName ? (
              <div style={{ display:'flex', gap:4, alignItems:'center' }}>
                <input value={nameInput} onChange={e => setNameInput(e.target.value)}
                  onKeyDown={e => { if (e.key==='Enter') saveGameName(); if (e.key==='Escape') setEditingName(false) }}
                  onBlur={saveGameName} autoFocus style={{ width:180, fontSize:14, fontWeight:700, padding:'3px 6px' }} />
                <button className="sf-btn sf-btn-ghost sf-btn-sm" onClick={() => setEditingName(false)} style={{ padding:'2px 6px' }}>x</button>
              </div>
            ) : (
              <div style={{ fontWeight:700, fontSize:14, color:'var(--sf-text)', cursor:'pointer', lineHeight:1.3 }} onClick={() => { setNameInput(game?.name||''); setEditingName(true) }} title="Click to edit">
                {game?.name || 'Soundify Game'} <span style={{ fontSize:10, color:'var(--sf-text3)', fontWeight:400 }}>edit</span>
              </div>
            )}
            <div style={{ fontSize:9.5, fontWeight:600, color:'var(--sf-text3)', letterSpacing:'.04em', textTransform:'uppercase', marginTop:1 }}>Soundify Builder</div>
          </div>
        </div>

        <div className="sf-tabs" style={{ marginBottom:0, borderBottom:'none', justifySelf:'center' }}>
          {TABS.map(t => (
            <button key={t.id} className={`sf-tab${activeTab===t.id?' active':''}`} onClick={() => setActiveTab(t.id)} style={{ padding:'6px 14px', fontSize:12.5 }}>
              {t.label}
            </button>
          ))}
        </div>

        <div style={{ display:'flex', gap:6, alignItems:'center', justifySelf:'end' }}>
          <button className="sf-btn sf-btn-ghost sf-btn-sm" style={{ padding:'6px 8px', fontSize:16, lineHeight:1 }}
            onClick={() => { navigator.clipboard.writeText(gameLink); showToast('Link copied!') }}
            title="Copy game link">link</button>
          <a href={gameLink} target="_blank" rel="noreferrer" className="sf-btn sf-btn-ghost sf-btn-sm"
            style={{ padding:'6px 8px', fontSize:16, lineHeight:1, textDecoration:'none' }}
            title="Preview game">preview</a>
        </div>
      </div>

      <div style={{ maxWidth:800, margin:'0 auto', padding:'24px 20px' }}>
        {activeTab === 'display' && (
          <div>
            <div className="sf-card" style={{ padding:20, marginBottom:16 }}>
              <div className="sf-section-title">Visuals</div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(2, minmax(220px, 1fr))', gap:20, justifyItems:'center', alignItems:'start' }}>
                <ImageUpload label="Game Background Image" url={settings._bgPreview || settings.bg_image_url} onFile={f => { setS('_bgImageFile', f); setS('_bgPreview', URL.createObjectURL(f)) }} onClear={() => { setS('bg_image_url', ''); setS('_bgImageFile', null); setS('_bgPreview', null) }} />
                <ImageUpload label="Game Logo" url={settings._logoPreview || settings.game_logo_url} onFile={f => { setS('_gameLogoFile', f); setS('_logoPreview', URL.createObjectURL(f)) }} onClear={() => { setS('game_logo_url', ''); setS('_gameLogoFile', null); setS('_logoPreview', null) }} />
              </div>
            </div>

            <div className="sf-card" style={{ padding:20, marginBottom:16 }}>
              <div className="sf-section-title">Game Texts</div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr', gap:12, alignItems:'end' }}>
                <div className="sf-fg"><span className="sf-label">Heading 1 (title)</span><input value={settings.heading_1 || ''} onChange={e => setS('heading_1', e.target.value)} placeholder="Soundify Game" /></div>
                <div className="sf-fg"><span className="sf-label">Heading 2 (subtitle)</span><input value={settings.heading_2 || ''} onChange={e => setS('heading_2', e.target.value)} placeholder="Listen and guess the song!" /></div>
                <div className="sf-fg"><span className="sf-label">Intro Text</span><input value={settings.heading_3 || ''} onChange={e => setS('heading_3', e.target.value)} placeholder="Play the clip and pick the correct answer" /></div>
              </div>
            </div>

            <div className="sf-card" style={{ padding:20, marginBottom:16 }}>
              <div className="sf-section-title">Form Fields</div>
              <p style={{ color:'var(--sf-text2)', marginBottom:16, fontSize:13 }}>These fields appear on the registration screen before the game starts.</p>
              {formFields.map((f,i) => (
                <div key={i} className="sf-card" style={{ marginBottom:10, padding:'12px 16px' }}>
                  <div style={{ display:'flex', gap:10, flexWrap:'wrap', alignItems:'flex-end' }}>
                    <div className="sf-fg" style={{ flex:2, minWidth:130 }}><span className="sf-label">Label</span><input value={f.field_label} onChange={e => updateFormField(i,'field_label',e.target.value)} /></div>
                    <div className="sf-fg" style={{ flex:1, minWidth:110 }}><span className="sf-label">Type</span><select value={f.field_type} onChange={e => updateFormField(i,'field_type',e.target.value)}><option value="text">Text</option><option value="email">Email</option><option value="phone">Phone</option><option value="number">Number</option></select></div>
                    <label style={{ display:'flex', alignItems:'center', gap:6, fontSize:13, cursor:'pointer', paddingBottom:2, whiteSpace:'nowrap' }}><input type="checkbox" checked={!!f.is_required} onChange={e => updateFormField(i,'is_required',e.target.checked?1:0)} style={{ width:16,height:16 }} /> Required</label>
                    <button className="sf-btn sf-btn-danger sf-btn-sm" onClick={() => removeFormField(i)}>x</button>
                  </div>
                </div>
              ))}
              <div style={{ display:'flex', gap:10, marginTop:16, justifyContent:'center' }}>
                <button className="sf-btn sf-btn-ghost" onClick={addFormField}>+ Add Field</button>
                <button className="sf-btn sf-btn-primary" onClick={saveFormFields} disabled={savingForm}>{savingForm ? 'Saving...' : 'Save Form'}</button>
              </div>
            </div>

            <button className="sf-btn sf-btn-primary" onClick={saveSettings} disabled={saving} style={{ width:'100%', padding:'12px', justifyContent:'center', fontSize:14 }}>
              {saving ? 'Saving...' : 'Save Display Settings'}
            </button>
          </div>
        )}

        {activeTab === 'songs' && (
          <div>
            <div className="sf-card" style={{ padding:20, marginBottom:16 }}>
              <div className="sf-section-title">Add New Song</div>
              <p style={{ color:'var(--sf-text2)', marginBottom:16, fontSize:13 }}>Upload an audio clip and provide 4 options. Mark the correct answer.</p>

              <div className="sf-fg" style={{ marginBottom:12 }}>
                <span className="sf-label">Song Title</span>
                <input value={newSong.song_title} onChange={e => setNewSong(p => ({...p, song_title: e.target.value}))} placeholder="Song title / display name" />
              </div>

              <div className="sf-fg" style={{ marginBottom:12 }}>
                <span className="sf-label">Song Audio File (MP3/WAV/OGG)</span>
                <input type="file" ref={songFileRef} accept="audio/mpeg,audio/mp3,audio/wav,audio/ogg" style={{ fontSize:13 }} />
              </div>

              <div style={{ marginBottom:12 }}>
                <span className="sf-label" style={{ marginBottom:8, display:'block' }}>Answer Options</span>
                {[1,2,3,4].map(n => (
                  <div key={n} className={`sf-opt-block${newSong.correct_option === n ? ' is-correct' : ''}`}>
                    <div className="sf-fg" style={{ marginBottom:0 }}>
                      <span className="sf-label">Option {n}</span>
                      <input value={newSong[`option_${n}`]} onChange={e => setNewSong(p => ({...p, [`option_${n}`]: e.target.value}))} placeholder={`Option ${n}`}
                        style={{ fontSize:13 }} />
                    </div>
                    <button type="button" className={`sf-mark-btn${newSong.correct_option === n ? ' active' : ''}`}
                      onClick={() => setNewSong(p => ({...p, correct_option: n}))}>
                      {newSong.correct_option === n ? '✓ Correct Answer' : '○ Mark as Correct'}
                    </button>
                  </div>
                ))}
              </div>

              <button className="sf-btn sf-btn-primary" onClick={handleAddSong} disabled={addingSong} style={{ width:'100%', justifyContent:'center' }}>
                {addingSong ? 'Adding...' : '+ Add Song'}
              </button>
            </div>

            <div className="sf-section-title" style={{ marginTop:20 }}>Song List ({songs.length} songs)</div>
            {songs.length === 0 ? (
              <div style={{ textAlign:'center', padding:'40px 20px', color:'var(--sf-text2)' }}>
                <p>No songs added yet. Add your first song above.</p>
              </div>
            ) : (
              songs.map((song, i) => (
                <div key={song.id} className="sf-song-card">
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:8 }}>
                    <div>
                      <div style={{ fontWeight:700, fontSize:14 }}>{i+1}. {song.song_title}</div>
                      <div style={{ fontSize:11, color:'var(--sf-text3)', marginTop:2 }}>Correct: Option {song.correct_option}</div>
                    </div>
                    <button className="sf-btn sf-btn-danger sf-btn-sm" onClick={() => handleDeleteSong(song)}>Delete</button>
                  </div>
                  <audio controls src={song.song_url} style={{ width:'100%', height:32, marginBottom:8 }} />
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:6 }}>
                    {[1,2,3,4].map(n => (
                      <div key={n} style={{ padding:'6px 10px', borderRadius:6, fontSize:12, background: song.correct_option === n ? '#dcfce7' : 'var(--sf-surface2)', border: song.correct_option === n ? '1px solid #86efac' : '1px solid var(--sf-border)', color: song.correct_option === n ? '#16a34a' : 'var(--sf-text2)' }}>
                        {n}. {song[`option_${n}`]}
                        {song.correct_option === n && <span className="sf-correct-badge" style={{ marginLeft:6 }}>Correct</span>}
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'sounds' && (
          <div>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:20, flexWrap:'wrap', gap:12 }}>
              <div>
                <h3 style={{ color:'var(--sf-text)', fontFamily:'inherit', marginBottom:4 }}>Sound Library</h3>
                <p style={{ color:'var(--sf-text2)', fontSize:13 }}>Upload MP3, WAV or OGG files for game effects (correct/wrong/win/lose sounds).</p>
              </div>
              <div>
                <input type="file" ref={soundUploadRef} accept="audio/mpeg,audio/mp3,audio/wav,audio/ogg,audio/x-wav,audio/wave" onChange={uploadSound} style={{ display: 'none' }} />
                <button className="sf-btn sf-btn-primary" onClick={() => soundUploadRef.current.click()} disabled={soundUploading}>
                  {soundUploading ? 'Uploading...' : '+ Upload Sound'}
                </button>
              </div>
            </div>
            <div className="sf-card" style={{ marginBottom:20, padding:16 }}>
              <div className="sf-section-title">Assign Sounds to Game</div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:12 }}>
                <div className="sf-fg"><span className="sf-label">Correct Answer Sound</span><select value={settings.sound_correct_id||''} onChange={e => setS('sound_correct_id', e.target.value)}><option value="">None</option>{sounds.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
                <div className="sf-fg"><span className="sf-label">Wrong Answer Sound</span><select value={settings.sound_wrong_id||''} onChange={e => setS('sound_wrong_id', e.target.value)}><option value="">None</option>{sounds.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
                <div className="sf-fg"><span className="sf-label">Win Sound</span><select value={settings.win_sound_id||''} onChange={e => setS('win_sound_id', e.target.value)}><option value="">None</option>{sounds.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
                <div className="sf-fg"><span className="sf-label">Lose Sound</span><select value={settings.lose_sound_id||''} onChange={e => setS('lose_sound_id', e.target.value)}><option value="">None</option>{sounds.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
              </div>
              <div style={{ display:'flex', justifyContent:'center', marginTop:16 }}>
                <button className="sf-btn sf-btn-primary sf-btn-sm" onClick={saveSettings} disabled={saving}>{saving ? 'Saving...' : 'Save Sound Assignments'}</button>
              </div>
            </div>
            {sounds.length === 0 ? (
              <div style={{ textAlign:'center', padding:'40px 20px', color:'var(--sf-text2)' }}>
                <p style={{ marginBottom:16 }}>No sounds yet. Upload MP3, WAV, or OGG files.</p>
                <button className="sf-btn sf-btn-primary" onClick={() => soundUploadRef.current.click()}>+ Upload Sound</button>
              </div>
            ) : (
              <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                {sounds.map(s => (
                  <div key={s.id} className="sf-card" style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 16px' }}>
                    <div style={{ flex:1 }}><div style={{ fontWeight:700, fontSize:14 }}>{s.name}</div></div>
                    <audio controls src={s.url} style={{ height:32 }} />
                    <button className="sf-btn sf-btn-danger sf-btn-sm" onClick={() => deleteSound(s)}>del</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'email' && (
          <div>
            <div className="sf-card" style={{ padding:20, marginBottom:16 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
                <div>
                  <div className="sf-section-title" style={{ marginBottom:4 }}>Email Template</div>
                  <p style={{ color:'var(--sf-text2)', fontSize:13, margin:0 }}>Configure the completion email sent to players.</p>
                </div>
                <label style={{ display:'flex', alignItems:'center', gap:8, fontSize:13, cursor:'pointer' }}>
                  <input type="checkbox" checked={!!emailTemplate.is_enabled} onChange={e => setEmailTemplate({ ...emailTemplate, is_enabled:e.target.checked?1:0 })} style={{ width:16, height: 16 }} />
                  Enable email
                </label>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 }}>
                <div className="sf-fg"><span className="sf-label">Sender Name</span><input value={emailTemplate.sender_name||''} onChange={e => setEmailTemplate({ ...emailTemplate, sender_name:e.target.value })} placeholder="Promo Games" /></div>
                <div className="sf-fg"><span className="sf-label">Sender Email</span><input value={emailTemplate.sender_email||''} onChange={e => setEmailTemplate({ ...emailTemplate, sender_email:e.target.value })} placeholder="noreply@yourdomain.com" /></div>
              </div>
              <div className="sf-fg" style={{ marginBottom:14 }}><span className="sf-label">Subject</span><input value={emailTemplate.subject||''} onChange={e => setEmailTemplate({ ...emailTemplate, subject:e.target.value })} placeholder="Congratulations {{name}}!" /></div>
              <div className="sf-fg" style={{ marginBottom:14 }}><span className="sf-label">Header Text</span><input value={emailTemplate.header_text||''} onChange={e => setEmailTemplate({ ...emailTemplate, header_text:e.target.value })} placeholder="Congratulations!" /></div>
              <div className="sf-fg" style={{ marginBottom:14 }}><span className="sf-label">Email Body (HTML)</span><textarea rows={7} value={emailTemplate.body_html||''} onChange={e => setEmailTemplate({ ...emailTemplate, body_html:e.target.value })} placeholder="<p>Thank you for playing, {{name}}!</p>" style={{ resize:'vertical', fontFamily:'monospace', fontSize:13 }} /></div>
              <div className="sf-fg" style={{ marginBottom:20 }}><span className="sf-label">Footer Text</span><input value={emailTemplate.footer_text||''} onChange={e => setEmailTemplate({ ...emailTemplate, footer_text:e.target.value })} placeholder="Your Company" /></div>
              <button className="sf-btn sf-btn-primary" onClick={saveEmailTemplate} disabled={saving} style={{ width:'100%', padding:'12px', justifyContent:'center', fontSize:14 }}>
                {saving ? 'Saving...' : 'Save Email Template'}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'thankyou' && (
          <div>
            <div className="sf-card" style={{ padding:20, marginBottom:16 }}>
              <div className="sf-section-title">Thank You Settings</div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, marginBottom:16 }}>
                <div className="sf-fg"><span className="sf-label">Thank You Heading</span><input value={settings.thankyou_heading_text||''} onChange={e=>setS('thankyou_heading_text',e.target.value)} placeholder="Thank you!" /></div>
                <div className="sf-fg"><span className="sf-label">Thank You Subtitle</span><input value={settings.thankyou_subtitle_text||''} onChange={e=>setS('thankyou_subtitle_text',e.target.value)} placeholder="Thanks for playing!" /></div>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, marginBottom:16 }}>
                <ImageUpload label="Thank You Background" url={settings._tyPreview || settings.thankyou_bg_image_url} onFile={f => { setS('_tyBgImageFile',f); setS('_tyPreview',URL.createObjectURL(f)) }} onClear={() => { setS('thankyou_bg_image_url',''); setS('_tyBgImageFile',null); setS('_tyPreview',null) }} />
                <ImageUpload label="Submit Confirm GIF" url={settings._submitGifPreview || settings.submit_confirm_gif_url} onFile={f => { setS('_submitGifFile',f); setS('_submitGifPreview',URL.createObjectURL(f)) }} onClear={() => { setS('submit_confirm_gif_url',''); setS('_submitGifFile',null); setS('_submitGifPreview',null) }} />
              </div>
              <div className="sf-fg" style={{ marginBottom:10 }}><span className="sf-label">Redirect URL</span><input value={settings.redirect_url||''} onChange={e=>setS('redirect_url',e.target.value)} placeholder="https://yourwebsite.com/thankyou" /></div>
              <button className="sf-btn sf-btn-primary" onClick={saveSettings} disabled={saving} style={{ width:'100%', padding:'12px', justifyContent:'center', fontSize:14 }}>
                {saving ? 'Saving...' : 'Save Thank You Settings'}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div>
            <div className="sf-card" style={{ padding:20, marginBottom:16 }}>
              <div className="sf-section-title">Game Settings</div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, marginBottom:16 }}>
                <div className="sf-fg"><span className="sf-label">Font Family</span><input value={settings.font_family||''} onChange={e=>setS('font_family',e.target.value)} placeholder="Poppins" /></div>
                <div className="sf-fg"><span className="sf-label">Background Color</span><input type="color" value={settings.bg_color||'#1a1a2e'} onChange={e=>setS('bg_color',e.target.value)} style={{ height:40, padding:4 }} /></div>
                <div className="sf-fg"><span className="sf-label">Primary Color</span><input type="color" value={settings.primary_color||'#8b5cf6'} onChange={e=>setS('primary_color',e.target.value)} style={{ height:40, padding:4 }} /></div>
                <div className="sf-fg"><span className="sf-label">Time per Song (seconds)</span><input type="number" value={settings.time_per_question||30} onChange={e=>setS('time_per_question',e.target.value)} min={5} max={120} placeholder="30" /><span style={{ fontSize:11, color:'var(--sf-text3)', marginTop:2 }}>Default: 30s</span></div>
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:12 }}>
                <input type="checkbox" checked={!!settings.terms_enabled} onChange={e => setS('terms_enabled', e.target.checked?1:0)} style={{ width:16,height:16 }} />
                <span style={{ fontSize:13, fontWeight:600 }}>Require Terms & Conditions</span>
              </div>
              {settings.terms_enabled ? (
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                  <div className="sf-fg"><span className="sf-label">Terms Text</span><input value={settings.terms_text||''} onChange={e=>setS('terms_text',e.target.value)} placeholder="Terms & Conditions" /></div>
                  <div className="sf-fg"><span className="sf-label">Terms URL</span><input value={settings.terms_url||''} onChange={e=>setS('terms_url',e.target.value)} placeholder="https://yoursite.com/terms" /></div>
                </div>
              ) : null}
              <button className="sf-btn sf-btn-primary" onClick={saveSettings} disabled={saving} style={{ width:'100%', padding:'12px', justifyContent:'center', fontSize:14, marginTop:16 }}>
                {saving ? 'Saving...' : 'Save Settings'}
              </button>
            </div>

            <div className="sf-card" style={{ padding:20, marginBottom:16 }}>
              <div className="sf-section-title">Progress & Timing</div>
              <div className="sf-fg" style={{ marginBottom:0 }}><span className="sf-label">Maximum Sound Replays</span>
                <input type="number" min={0} max={10} value={settings.max_sound_replays ?? 1} onChange={e => setS('max_sound_replays', parseInt(e.target.value) || 0)} placeholder="1" />
                <span style={{ fontSize:11, color:'var(--sf-text3)', marginTop:2 }}>Default: 1 (0 = no replay, 1 = one additional replay, etc.)</span>
              </div>
              <button className="sf-btn sf-btn-primary" onClick={saveSettings} disabled={saving} style={{ width:'100%', padding:'12px', justifyContent:'center', fontSize:14, marginTop:16 }}>
                {saving ? 'Saving...' : 'Save Progress & Timing'}
              </button>
            </div>
          </div>
        )}
      </div>

      {toast && <ToastComp msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}