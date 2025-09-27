### Motivera ditt val av databas.

Jag valde att använda en NoSQL databas med MongoDB eftersom jag ville lära mig hur man arbetar med dokumentbaserade databaser. Den viktigaste för mig var att förstå hur man bygger relationer mellan olika collections, vilket fungerar annorlunda jämfört med klassiska SQL databaser. Dessutom passar MongoDB bra för projekt där jag ville vara mer flexibel med datastrukturen och snabbt kunna göra ändringar utan att behöva definiera en strikt databasmodell från början.

### Redogör vad de olika teknikerna (ex. verktyg, npm-paket, etc.) gör i applikationen.

I det här projektet använde jag flera tekniker för att bygga applikationen:

- TypeScript: Säkerställer att rätt typer av data används, vilket minskar buggar och gör koden mer robust.
- MongoDB: Själva databasen där all data sparas.
- Mongoose (ODM): Underlättar arbetet med databasen genom att skapa modeller och strukturer för mina collections. Det gör det enklare att hantera data på ett mer organiserat sätt.
- bcrypt: Används för att kryptera användarnas lösenord innan de sparas i databasen. Jag använder SALT rounds för att göra lösenorden säkrare.
- dotenv: Lagrar känslig information, som MONGODB_URI och antalet SALT rounds, i en .env-fil. På så sätt riskerar dessa uppgifter inte att läcka ut.
- Express: Ramverket jag använder för att bygga servern, definiera mina routes och hantera HTTP förfrågningar.
- Zod: Ett valideringsbibliotek som ser till att användarens input är korrekt innan den sparas i databasen.

### Redogör översiktligt hur applikationen fungerar.

I min src mapp delade jag upp applikationen i olika mappar, exempelvis controllers,routes och models.

- I models skapade jag två filer: en för users och en för tasks. Där definierade jag tydlig struktur och koppling mellan de två collections.
- I controllers skrev jag logiken för CRUD-operationerna för både users och tasks.
- Dessa exporterades sedan till routes, där de används för att hantera inkommande förfrågningar från klienten.
- Slutligen har jag en config fil där jag definierar databasuppkopplingen till MongoDB.

För att testa routes och alla CRUD funktioner för att skapa users och tasks samt koppla dem använde jag Thunder Client.
