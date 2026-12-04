import {createFileRoute,Link} from '@tanstack/react-router';
import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {PageHeading,metadata} from '@/components/agency';
import {contact} from '@/data/projects';
import {Button} from '@/components/ui/button';
import {Checkbox} from '@/components/ui/checkbox';
import {briefSchema,projectBriefPayload,projectTypeFromQuery,projectTypes,platforms,timelines,budgets} from '@/lib/project-brief';

export const Route=createFileRoute('/contact')({validateSearch:(search:{type?:unknown})=>typeof search.type==='string'?{type:search.type}:{},head:()=>metadata({title:'Start your Shopify project',description:'Talk to Comeasy about your Shopify store, custom app, integration, migration or growth project.',path:'/contact'}),component:Contact});

type Status='idle'|'sending'|'sent'|'error';

function Contact(){
  const {type}=Route.useSearch();
  const preselectedService=projectTypeFromQuery(type);
  const [status,setStatus]=useState<Status>('idle');
  const [agency,setAgency]=useState(false);
  const submitting=useRef(false);
  const statusRef=useRef<HTMLParagraphElement>(null);
  useEffect(()=>{if(status==='sent'||status==='error') statusRef.current?.focus();},[status]);
  async function onSubmit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(submitting.current) return;
    const form=e.currentTarget;
    const data=new FormData(form);
    const result=briefSchema.safeParse({...Object.fromEntries(data),agency});
    if(!result.success){
      const issue=result.error.issues[0];
      const field=issue?form.elements.namedItem(String(issue.path[0])):null;
      if(field instanceof HTMLInputElement||field instanceof HTMLSelectElement||field instanceof HTMLTextAreaElement){
        field.setCustomValidity(issue?.message||'Please check this field.');
        field.reportValidity();
      }
      return;
    }
    submitting.current=true;
    setStatus('sending');
    try{
      const res=await fetch('https://formsubmit.co/ajax/eeecc2e150d6c41e6249660ce5fbb171',{
        method:'POST',
        headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify(projectBriefPayload(result.data,window.location.search)),
      });
      const json=await res.json().catch(()=>({}));
      if(!res.ok||json.success===false||json.success==='false') throw new Error(json.message||'Failed');
      form.reset();
      setAgency(false);
      setStatus('sent');
    }catch{
      setStatus('error');
    }finally{
      submitting.current=false;
    }
  }
  return <main id="main" tabIndex={-1}>
    <PageHeading label="Start a project" title="Tell us what needs to get built." description="Share the requirement, the platform you are on today and the outcome you need. We read every brief and reply by email."/>
    <div className="container contact-grid">
      <div className="contact-details">
        <div><h2>Email</h2><a href={`mailto:${contact.email}`}>{contact.email} <ArrowUpRight className="inline size-4"/></a></div>
        <div><h2>Call or WhatsApp</h2><a href={`https://wa.me/${contact.telephone.replace('+','')}`} target="_blank" rel="noreferrer">+91 94082 87186 <ArrowUpRight className="inline size-4"/></a></div>
        <div><h2>Based in</h2><p>Surat, Gujarat, India<br/><span className="text-muted-foreground text-sm">Working with brands worldwide.</span></p></div>
        <Button asChild variant="outline"><a className="booking-link" href="https://calendly.com/d/d3hn-w48-9bz" target="_blank" rel="noreferrer">Book a conversation <ArrowUpRight/></a></Button>
      </div>
      <form className="contact-form" onSubmit={onSubmit} onInput={e=>{const field=e.target;if(field instanceof HTMLInputElement||field instanceof HTMLSelectElement||field instanceof HTMLTextAreaElement) field.setCustomValidity('');}}>
        <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{display:'none'}}/>
        <div className="field-row">
          <label className="form-field">Your name (required)<input name="name" autoComplete="name" placeholder="Alex Smith" required aria-required="true" maxLength={100}/></label>
          <label className="form-field">Business email (required)<input name="email" type="email" autoComplete="email" placeholder="alex@yourbrand.com" required aria-required="true" maxLength={255}/></label>
        </div>
        <div className="field-row">
          <label className="form-field">Company or brand (optional)<input name="company" autoComplete="organization" maxLength={200}/></label>
          <label className="form-field">Store or website URL (optional)<input name="store" type="url" autoComplete="url" placeholder="https://yourbrand.com" maxLength={2048}/></label>
        </div>
        <label className="form-field">Project type (required)<select key={preselectedService??'none'} name="service" required aria-required="true" defaultValue={preselectedService??''}><option value="" disabled>Choose one</option>{projectTypes.map(option=><option key={option}>{option}</option>)}</select></label>
        <div className="field-row">
          <label className="form-field">Current platform (optional)<select name="platform" defaultValue=""><option value="">Choose one</option>{platforms.map(option=><option key={option}>{option}</option>)}</select></label>
          <label className="form-field">Timeline (optional)<select name="timeline" defaultValue=""><option value="">Choose one</option>{timelines.map(option=><option key={option}>{option}</option>)}</select></label>
        </div>
        <label className="form-field">Budget range, USD (optional)<select name="budget" defaultValue=""><option value="">Choose one</option>{budgets.map(option=><option key={option}>{option}</option>)}</select></label>
        <label className="form-field">What needs to happen that doesn't today? (required)<textarea name="message" required aria-required="true" maxLength={10000} placeholder="The requirement, what you have tried, and what a good result looks like."/></label>
        <label className="agency-field"><Checkbox className="agency-checkbox" checked={agency} onCheckedChange={checked=>setAgency(checked===true)} aria-label="I'm an agency looking for an engineering partner."/>I'm an agency looking for an engineering partner.</label>
        <div><Button variant="ink" size="lg" type="submit" disabled={status==='sending'}>{status==='sending'?'Sending…':'Send brief'} <ArrowUpRight/></Button></div>
        <p className="form-note">Your details are sent to our team by email. Read our <Link to="/privacy">privacy policy</Link>.</p>
        <p ref={statusRef} tabIndex={-1} className={`form-note brief-status ${status==='sent'?'form-success':status==='error'?'form-error':''}`} role={status==='error'?'alert':'status'}>
          {status==='sent'?'Thank you. We have your brief and will reply by email.'
          :status==='error'?<>Sorry, we could not send your brief. Please try again or email us at <a href={`mailto:${contact.email}`}>{contact.email}</a>.</>
          :null}
        </p>
      </form>
    </div>
  </main>;
}
