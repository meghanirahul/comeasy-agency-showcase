import {describe,expect,it} from 'vitest';
import {briefSchema,projectBriefPayload,projectTypeFromQuery} from '@/lib/project-brief';

const brief={name:'Test Visitor',email:'test@example.com',company:'Test company',store:'https://example.com',service:'Custom Shopify app' as const,platform:'Shopify',timeline:'Within 1 to 3 months',budget:'5,000 to 15,000',message:'A custom app requirement.',agency:false,_honey:''};

describe('Project brief',()=>{
  it('preserves delivery settings and all original fields',()=>{
    expect(projectBriefPayload(brief,'')).toMatchObject({name:'Test Visitor',email:'test@example.com',store:'https://example.com',service:'Custom Shopify app',message:'A custom app requirement.',_subject:'Comeasy project enquiry: Custom Shopify app',_replyto:'test@example.com',_template:'table',_captcha:'false',_honey:''});
  });
  it('adds qualification and page fields',()=>{
    expect(projectBriefPayload(brief,'')).toMatchObject({company:'Test company',platform:'Shopify',timeline:'Within 1 to 3 months',budget:'5,000 to 15,000',agency:false,page:'/contact'});
  });
  it('appends agency to the subject only for agency briefs',()=>{
    expect(projectBriefPayload({...brief,agency:true},'')._subject).toBe('Comeasy project enquiry: Custom Shopify app (agency)');
  });
  it('reads campaign fields from the query string',()=>{
    expect(projectBriefPayload(brief,'?utm_source=partner&utm_medium=email&utm_campaign=launch')).toMatchObject({utm_source:'partner',utm_medium:'email',utm_campaign:'launch'});
  });
  it('uses empty campaign fields when absent',()=>{
    expect(projectBriefPayload(brief,'')).toMatchObject({utm_source:'',utm_medium:'',utm_campaign:''});
  });
  it('rejects removed project types',()=>{
    for(const service of ['Conversion & growth','Consultation','AI agents','Shopify development']) expect(briefSchema.safeParse({...brief,service}).success).toBe(false);
  });
  it('requires valid name, email, project type and message',()=>{
    for(const change of [{name:''},{email:'invalid'},{service:''},{message:'   '}]) expect(briefSchema.safeParse({...brief,...change}).success).toBe(false);
  });
  it('rejects executable website URLs',()=>{
    expect(briefSchema.safeParse({...brief,store:'javascript:alert(1)'}).success).toBe(false);
  });
  it('maps every service query to its project type',()=>{
    expect(Object.fromEntries(['functions-checkout','custom-app','store-build','integration','migration','performance'].map(type=>[type,projectTypeFromQuery(type)]))).toEqual({
      'functions-checkout':'Functions or checkout logic',
      'custom-app':'Custom Shopify app',
      'store-build':'Store or storefront build',
      integration:'Integration or automation',
      migration:'Migration to Shopify',
      performance:'Performance, conversion or SEO',
    });
  });
  it('ignores unknown and missing service query values',()=>{
    expect(projectTypeFromQuery('unknown-service')).toBeUndefined();
    expect(projectTypeFromQuery('toString')).toBeUndefined();
    expect(projectTypeFromQuery(undefined)).toBeUndefined();
  });
});