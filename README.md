## Cum se ruleaza

Ai nevoie de Node.js si de o baza de date MongoDB (eu am folosit MongoDB Atlas).

Backend: intra in folderul backend/server, ruleaza npm install, copiaza fisierul .env.example in .env si completeaza valorile (PORT, MONGO_URI, JWT_SECRET si CLIENT_URL), apoi porneste serverul cu npm run dev. Serverul ruleaza pe portul 5000.

Frontend: intr-un alt terminal, intra in folderul frontend, ruleaza npm install si apoi npm run dev. Aplicatia se deschide la http://localhost:5173.

Orice cont nou este un cont normal. Ca sa ai un cont de admin, schimbi campul role in admin direct in baza de date.

## Ce am realizat

Toate cerintele obligatorii sunt facute: homepage responsive, header si footer, navbar care se schimba dupa ce te loghezi, inregistrare, login cu token JWT salvat in localStorage, autorizare (doar proprietarul isi poate edita sau sterge vlogul), pagina de profil cu vlogurile tale si popup-ul de postare, pagina cu cele mai apreciate vloguri si top 3, plus filtrarea dupa tag-uri si cautarea dupa titlu.

Dintre bonusuri am facut: adminul poate sterge orice vlog, fiecare user isi poate edita si sterge propriile vloguri, iar la vloguri se poate adauga un video sau o imagine prin link (YouTube, mp4 sau imagine). Nu am facut resetarea parolei, logarea cu Google si upload-ul de fisiere direct din calculator.

Am adaugat si un numar de vizualizari care creste de fiecare data cand cineva deschide un vlog.

## Cum am abordat task-urile

Pentru login, serverul verifica emailul si parola si trimite inapoi un token. Frontend-ul il pastreaza in localStorage si il trimite la fiecare cerere. Daca token-ul nu mai e valid, utilizatorul este delogat automat.

Informatiile despre utilizatorul logat sunt tinute intr-un context React, asa ca navbar-ul si pagina de profil stiu imediat cine este logat.

Pentru autorizare, serverul raspunde cu 401 cand nu esti logat si cu 403 cand esti logat, dar nu ai voie sa faci actiunea respectiva (de exemplu, sa stergi vlogul altcuiva).

Fiecare vlog retine lista celor care i-au dat like si numarul total de like-uri. Like-ul si unlike-ul se fac printr-o singura operatie in baza de date, ca acelasi om sa nu poata da like de doua ori. Topul se face sortand vlogurile dupa numarul de like-uri.

Filtrarea dupa tag-uri afiseaza vlogurile care au cel putin unul dintre tag-urile alese. Cautarea dupa titlu se face direct in pagina.

## Ce am invatat

Inainte de proba nu eram familiarizat cu stack-ul MERN, asa ca pentru mine a fost o adevarata aventura chiar si doar sa ma obisnuiesc cu el. A fost interesant sa vad cum lucrurile prind forma. Mi-a placut in special sa lucrez la backend, pentru ca imi place sa gandesc logica din spatele aplicatiei. Am mai invatat ca o eroare pe care nu stiu cum s-o rezolv sau o pagina care nu se incarca cum trebuie nu sunt probleme atat de mari pe cat par si ca aproape orice se poate rezolva cu cateva cautari pe Google.
