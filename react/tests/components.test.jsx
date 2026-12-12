import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import ProfilePage from '../pages/ProfilePage.jsx';
import { FavoritesProvider, useFavorites } from '../context/FavoritesContext.jsx';
import { TripRouteTree } from '../routing/TripRoutes.jsx';
import PackageExplorer from '../pages/PackageExplorer.jsx';
import ContactForm from '../pages/ContactForm.jsx';
const profile = {name:'Demo Traveller',email:'demo@example.com',phone:'9876543210'};
const trip = {id:'trip-1',name:'Demo Traveller',service:'flights',date:'2027-01-01',guests:1,status:'Confirmed',payment_status:'Paid',total:1000,item:{name:'Demo Flight'}};
function mockProfile() { window.ewApi = vi.fn(async (path,method,body) => method === 'PUT' ? body : profile); }
describe('Profile UI', () => {
  it('loads, edits and saves the controlled profile form', async () => {
    mockProfile(); const user = userEvent.setup(); render(<ProfilePage />);
    const name = await screen.findByRole('textbox',{name:'Full name'});
    expect(name).toHaveValue(profile.name);
    await user.clear(name); await user.type(name,'Updated Traveller');
    await user.click(screen.getByRole('button',{name:'Save profile'}));
    expect(await screen.findByText('Profile updated.')).toBeInTheDocument();
    expect(window.ewApi).toHaveBeenCalledWith('/profile','PUT',{...profile,name:'Updated Traveller'});
  });
  it('blocks invalid submission and focuses the first invalid field', async () => {
    mockProfile(); const user = userEvent.setup(); render(<ProfilePage />);
    const name = await screen.findByRole('textbox',{name:'Full name'}); await user.clear(name);
    await user.click(screen.getByRole('button',{name:'Save profile'}));
    expect(name).toHaveFocus(); expect(name).toHaveAttribute('aria-invalid','true');
    expect(window.ewApi).not.toHaveBeenCalledWith('/profile','PUT',expect.anything());
  });
  it('shows a recoverable API error', async () => {
    window.ewApi = vi.fn().mockRejectedValueOnce(new Error('Network unavailable')).mockResolvedValue(profile);
    const user = userEvent.setup(); render(<ProfilePage />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Network unavailable');
    await user.click(screen.getByRole('button',{name:'Retry profile'}));
    expect(await screen.findByRole('textbox',{name:'Full name'})).toHaveValue(profile.name);
  });
});
function FavoriteProbe() { const f=useFavorites(); return <><span>Saved: {f.favoriteIds.length}</span><button disabled={!f.ready || f.busy} onClick={()=>f.handleToggleFavorite('demo')}>Toggle favorite</button></>; }
it('shares favorite state and persists changes via REST API', async () => {
  let ids=[]; window.ewApi=vi.fn(async (path,method,body)=>{if(method==='POST'){ids=[body.serviceId];return {ok:true};} if(method==='DELETE'){ids=[];return {ok:true};} return ids;});
  const user=userEvent.setup(); render(<FavoritesProvider><FavoriteProbe/><FavoriteProbe/></FavoritesProvider>);
  const toggle=screen.getAllByRole('button',{name:'Toggle favorite'})[0]; await waitFor(()=>expect(toggle).toBeEnabled());
  await user.click(toggle); await waitFor(()=>expect(screen.getAllByText('Saved: 1')).toHaveLength(2));
  await user.click(toggle); await waitFor(()=>expect(screen.getAllByText('Saved: 0')).toHaveLength(2));
  expect(window.ewApi).toHaveBeenCalledWith('/favorites/demo','DELETE',undefined);
});
describe('Nested trip routes', () => {
  it('navigates from the index to a dynamic trip and back', async () => {
    window.ewApi=vi.fn().mockResolvedValue([trip]);const user=userEvent.setup();
    render(<MemoryRouter initialEntries={['/']}><TripRouteTree/></MemoryRouter>);
    await user.click(await screen.findByRole('link',{name:/View booking details/}));
    expect(await screen.findByRole('heading',{name:'Demo Flight',level:2})).toBeInTheDocument();
    await user.click(screen.getByRole('link',{name:/All trips/}));
    expect(await screen.findByRole('heading',{name:'Demo Flight',level:3})).toBeInTheDocument();
    expect(window.ewApi).toHaveBeenCalledTimes(1);
  });
  it('does not reveal an unknown booking', async () => {
    window.ewApi=vi.fn().mockResolvedValue([trip]);render(<MemoryRouter initialEntries={['/trip/unknown']}><TripRouteTree/></MemoryRouter>);
    expect(await screen.findByText('Booking not found in your account.')).toBeInTheDocument();
  });
});
it('filters actual package cards with a controlled search', async () => {
  const packages=[{id:'p1',name:'Paris',location:'Paris',country:'France',theme:'City',region:'Europe',price:30000,rating:4.5,highlights:[],duration:'3 days'}, {id:'p2',name:'Bali',location:'Bali',country:'Indonesia',theme:'Beach',region:'Asia',price:20000,rating:4.6,highlights:[],duration:'4 days'}];
  window.ewApi=vi.fn(async path=>path==='/favorites'?[]:packages);
  const user=userEvent.setup();render(<FavoritesProvider><PackageExplorer/></FavoritesProvider>);
  expect(await screen.findByRole('heading',{name:'Paris'})).toBeInTheDocument();
  await user.type(screen.getByRole('searchbox',{name:'Search destination'}),'Bali');
  expect(screen.queryByRole('heading',{name:'Paris'})).not.toBeInTheDocument();expect(screen.getByRole('heading',{name:'Bali'})).toBeInTheDocument();
});
it('validates contact form before sending and submits valid input', async () => {
  window.ewApi=vi.fn().mockResolvedValue({ok:true});const user=userEvent.setup();render(<ContactForm/>);
  await user.click(screen.getByRole('button',{name:'Send message'}));expect(window.ewApi).not.toHaveBeenCalled();
  await user.type(screen.getByRole('textbox',{name:'Name'}),'Demo Traveller');await user.type(screen.getByRole('textbox',{name:'Email'}),'demo@example.com');await user.type(screen.getByRole('textbox',{name:'Message'}),'Hello');
  await user.click(screen.getByRole('button',{name:'Send message'}));await waitFor(()=>expect(window.ewApi).toHaveBeenCalledWith('/contact','POST',{name:'Demo Traveller',email:'demo@example.com',message:'Hello'}));
});
