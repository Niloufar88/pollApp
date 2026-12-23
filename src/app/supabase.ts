import { Service } from '@angular/core';
import { createClient } from '@supabase/supabase-js';

@Service()
export class Supabase {
  supabaseUrl = 'https://evjgmikzybnlkleqpebg.supabase.co';
  supabaseKey = 'sb_publishable_qvboj2HgQPYUO_CVUfMyvw_Cna3zyuQ';
  supabase = createClient(this.supabaseUrl, this.supabaseKey);
}
