# Portfolio: API en React-app

Backend en frontend voor mijn portfoliosite. Je kunt projecten en blogposts aanmaken, opvragen, wijzigen en verwijderen. De schrijf-routes zijn beveiligd met ASP.NET Core Identity. De React-app praat met de API en laat alles zien en beheren.

## Techniek

Backend (map PortfolioApi):

* .NET 10
* ASP.NET Core Minimal API (dus geen controllers)
* EF Core met SQL Server
* ASP.NET Core Identity (registratie, login met cookie, rollen)
* xUnit voor de tests
* Swagger UI om te testen

Frontend (map portfolio-web):

* React met Vite (JavaScript)
* React Router voor de pagina's
* fetch voor de aanroepen naar de API

## Mappen

* PortfolioApi: de API
* PortfolioApi.Tests: de tests van de API
* portfolio-web: de React-app

## Codestructuur van de API

De code is in lagen verdeeld, elke laag heeft een eigen map:

* Endpoints: de routes (projecten, blogposts en auth)
* Services: de logica en het omzetten naar DTO's
* Data: de DbContext en het aanmaken van de rollen
* Models: de entiteiten (Project en Blogpost)
* Dtos: de invoer en uitvoer van de API

## Hoe werken React, de API en de database samen?

    Browser (React, poort 5173) -> API (poort 5175) -> SQL Server

* React draait op http://localhost:5173 en haalt gegevens op met fetch.
* De API draait op http://localhost:5175 en praat met de database via EF Core.
* In portfolio-web/vite.config.js staat een proxy: elke aanvraag naar /api gaat van poort 5173 door naar poort 5175. Voor de browser lijkt alles op één adres. Daardoor wordt de Identity-cookie gewoon meegestuurd en heb ik geen CORS nodig.
* Inloggen gebeurt met een Identity-cookie. In React staat geen wachtwoord, geen token en niets in localStorage.
* Na een refresh vraagt React aan de API wie er is ingelogd en welke rol die heeft (GET /api/auth/me).
* De API controleert zelf de rol. React verbergt alleen de knoppen voor een Gast, en laat een uitleg zien bij 401 en 403.

## Starten

### 1. SQL Server (Docker)

Ik gebruik een Mac, dus de SQL Server draait bij mij in Docker.

De eerste keer:

    docker run -e "ACCEPT_EULA=Y" -e "MSSQL_SA_PASSWORD=jouwwachtwoord" -p 1433:1433 --name sql_server -d mcr.microsoft.com/mssql/server:2022-latest

Daarna:

    docker start sql_server

De connectionstring zet ik in de user-secrets, zodat er geen wachtwoord in de code staat:

    dotnet user-secrets set "ConnectionStrings:PortfolioDb" "Server=localhost,1433;Database=PortfolioDb;User Id=sa;Password=jouwwachtwoord;TrustServerCertificate=True" --project PortfolioApi

De database maak ik aan met de EF Core migraties (vanuit de map met PortfolioApi.sln). Dit maakt ook de Identity-tabellen aan (AspNetUsers, AspNetRoles, AspNetUserRoles):

    dotnet ef database update --project PortfolioApi

### 2. De API starten

Vanuit de map met PortfolioApi.sln:

    dotnet run --project PortfolioApi

De API draait op http://localhost:5175. Swagger staat op http://localhost:5175/swagger.

### 3. De React-app starten

In een tweede terminal:

    cd portfolio-web
    npm install
    npm run dev

Open daarna http://localhost:5173.

## Registreren en inloggen

* POST /api/auth/register maakt een gebruiker. Iedere nieuwe gebruiker krijgt de rol Gast.
* POST /api/auth/login geeft een authenticatiecookie terug.
* GET /api/auth/me geeft het e-mailadres en de rollen van de ingelogde gebruiker. Zonder login geeft de API 401. React gebruikt deze route na een refresh.
* POST /api/auth/logout haalt de cookie weg.
* De rollen Gast, Editor en Admin worden bij het starten van de API automatisch aangemaakt.
* Na een wijziging van een rol moet de gebruiker opnieuw inloggen, want de rol staat in de cookie.

## Wie mag wat

* Alle GET-routes van projecten en blogposts zijn voor iedereen.
* POST, PUT en DELETE mogen alleen Editor en Admin.
* Zonder login geeft de API 401. Met een ingelogde gebruiker zonder Editor- of Admin-rol geeft de API 403. De API stuurt dus geen omleiding naar een loginpagina, maar een echte 401 of 403, zodat React er een uitleg bij kan tonen.
* In React zien alleen Editor en Admin de knoppen om toe te voegen, te wijzigen en te verwijderen. Bij verwijderen vraagt de app eerst om een bevestiging.

## Editor en Admin maken (lokaal)

Editor en Admin kun je niet via de API krijgen, dat doe ik handmatig in de lokale database:

1. Registreer eerst een gewone gebruiker via de React-app of via /api/auth/register, bijvoorbeeld editor@test.nl.
2. Voer dit uit in de database:

        INSERT INTO AspNetUserRoles (UserId, RoleId)
        SELECT u.Id, r.Id
        FROM AspNetUsers u, AspNetRoles r
        WHERE u.Email = 'editor@test.nl' AND r.Name = 'Editor';

3. Voor een Admin doe je hetzelfde met r.Name = 'Admin'.
4. Log daarna opnieuw in.

Controleren wie welke rol heeft:

    SELECT u.Email, r.Name AS Rol
    FROM AspNetUsers u
    JOIN AspNetUserRoles ur ON ur.UserId = u.Id
    JOIN AspNetRoles r ON r.Id = ur.RoleId;

## Tests en build

De tests van de API staan in PortfolioApi.Tests (xUnit). Ze starten de API met WebApplicationFactory en sturen echte HTTP-verzoeken. Elke test gebruikt een eigen SQLite-database in het geheugen, dus mijn echte database wordt niet aangeraakt. Uitvoeren vanuit de map met PortfolioApi.sln:

    dotnet test

De React-app bouwen:

    cd portfolio-web
    npm run build