import {createServer} from 'node:http'
const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>QABrew fixture</title><style>body{font:1.1rem system-ui;max-width:40rem;margin:auto;padding:1rem}section{border-top:1px solid;padding:1rem 0}input,button{font:inherit;padding:.5rem;margin:.3rem}:focus-visible{outline:3px solid #0554bc}</style><main><h1>Synthetic flow lab</h1><section><h2>Signup</h2><form id="signup"><label>Demo email <input type="email" required></label><button>Create account</button></form></section><section><h2>Booking</h2><form id="booking"><label>Booking request <input required></label><button>Request booking</button></form></section><section><h2>Mock shop</h2><p>Notebook · C$12 each</p><button id="add">Add notebook</button><p id="total">Cart total C$0</p><button id="buy">Mock purchase</button></section><p role="status"></p></main><script>
const statusBox=document.querySelector('[role=status]');
const save=msg=>{localStorage.setItem('confirmation',msg);statusBox.textContent=msg};
statusBox.textContent=localStorage.getItem('confirmation')||'';
signup.onsubmit=e=>{e.preventDefault();save('Account saved')};
booking.onsubmit=e=>{e.preventDefault();BROKEN?statusBox.textContent='Booking unavailable':save('Booking saved')};
let count=0;add.onclick=()=>{count++;total.textContent='Cart total C$'+12*count};
buy.onclick=()=>{if(count)save('Order saved for C$'+12*count)};
</script></html>`
createServer((req,res)=>{
 if(req.url!=='/' || req.headers.host!=='127.0.0.1:43981'){res.writeHead(404).end();return}
 res.writeHead(200,{'content-type':'text/html','content-security-policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; form-action 'none'"}).end(html.replace('BROKEN',String(process.env.VARIANT==='broken')))
}).listen(43981,'127.0.0.1')
