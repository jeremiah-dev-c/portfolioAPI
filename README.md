# Portfolio: API en React-app

Backend en frontend voor mijn portfoliosite. Je kunt projecten en blogposts aanmaken, opvragen, wijzigen en verwijderen. De schrijf-routes zijn beveiligd met ASP.NET Core Identity. De React-app praat met de API en laat alles zien en beheren. De API en de React-app draaien in Docker-containers en staan live op Azure.

Website: https://web.wittysmoke-f5c11c18.germanywestcentral.azurecontainerapps.io

## Techniek

Backend (map PortfolioApi):

* .NET 10
* ASP.NET Core Minimal API
* EF Core met SQL Server
* ASP.NET Core Identity (registratie, login met cookie, rollen)
* CSRF-bescherming met antiforgery
* xUnit voor de tests
* Swagger UI om te testen

Frontend (map portfolio-web):

* React met Vite (JavaScript)
* React Router voor de pagina's
* fetch voor de aanroepen naar de API

Publicatie:

* Docker en Docker Compose
* GitHub Actions
* Azure Container Registry, Azure Container Apps en Azure SQL Database

## Starten met Docker Compose

1. Maak een .env-bestand van het voorbeeld en vul een eigen wachtwoord in. Het bestand .env staat in .gitignore.

        cp .env.example .env

2. Start de drie services (db, api en web):

        docker compose up --build

3. Maak de database aan (zie Migraties).
4. Open http://localhost:8080.

Controleren of de drie services draaien:

    docker compose ps

De data staat in het benoemde volume sqldata. Containers vervangen met behoud van de data:

    docker compose down
    docker compose up --build

## Starten zonder Compose

De SQL Server draait in Docker:

    docker run -e "ACCEPT_EULA=Y" -e "MSSQL_SA_PASSWORD=jouwwachtwoord" -p 1433:1433 --name sql_server -d mcr.microsoft.com/mssql/server:2022-latest

De connectionstring zet ik in de user-secrets:

    dotnet user-secrets set "ConnectionStrings:PortfolioDb" "Server=localhost,1433;Database=PortfolioDb;User Id=sa;Password=jouwwachtwoord;TrustServerCertificate=True" --project PortfolioApi

Lokaal gebruik ik HTTPS, want de cookie is Secure. Vertrouw het ontwikkelcertificaat en exporteer het voor Vite (localhost.pem en localhost.key staan in .gitignore):

    dotnet dev-certs https --trust
    dotnet dev-certs https --export-path portfolio-web/localhost.pem --format Pem --no-password

Start de API vanuit de map met PortfolioApi.sln (https://localhost:7175, Swagger op /swagger):

    dotnet run --project PortfolioApi --launch-profile https

Start de React-app in een tweede terminal en open https://localhost:5173. De Vite-proxy in vite.config.js stuurt /api door naar de API:

    cd portfolio-web
    npm install
    npm run dev

## Configuratie

* DB_PASSWORD: het wachtwoord van SQL Server. Staat in .env.
* ConnectionStrings__PortfolioDb: de connectionstring van de API. Compose zet hem zelf. Zonder Compose staat hij in de user-secrets.
* API_URL: het adres van de API voor nginx in de web-container. In Compose is dat http://api:8080. Op Azure is het het interne adres van de API.
* Cookies:AlwaysSecure: staat op Azure aan, zodat de cookie alleen via HTTPS gaat.
* De cookie is HttpOnly en Secure. Schrijvende aanvragen sturen het CSRF-token mee in de header X-CSRF-TOKEN (GET /api/security/csrf).
* Op Azure staan geheimen in GitHub secrets en Azure secrets. In de repository staan geen wachtwoorden of sleutels.

## Migraties

De API voert de migraties niet zelf uit. Dit maakt ook de Identity-tabellen aan (AspNetUsers, AspNetRoles, AspNetUserRoles). De rollen Gast, Editor en Admin maakt de API bij het starten wel zelf aan.

Lokaal, vanuit de map met PortfolioApi.sln. Met de user-secrets:

    dotnet ef database update --project PortfolioApi

Met de SQL Server van Compose (poort 1433):

    dotnet ef database update --project PortfolioApi --connection "Server=localhost,1433;Database=PortfolioDb;User Id=sa;Password=jouwwachtwoord;TrustServerCertificate=True"

Op Azure doet de workflow dit bij elke publicatie met een EF-bundle. Hij opent daarvoor tijdelijk de firewall van Azure SQL en sluit hem daarna weer.

## Registreren en inloggen

* POST /api/auth/register maakt een gebruiker. Iedere nieuwe gebruiker krijgt de rol Gast.
* POST /api/auth/login geeft een authenticatiecookie terug.
* GET /api/auth/me geeft het e-mailadres en de rollen van de ingelogde gebruiker. Zonder login geeft de API 401.
* POST /api/auth/logout haalt de cookie weg.
* Na een wijziging van een rol moet de gebruiker opnieuw inloggen, want de rol staat in de cookie.

## Wie mag wat

* Alle GET-routes van projecten en blogposts zijn voor iedereen.
* POST, PUT en DELETE mogen alleen Editor en Admin.
* Zonder login geeft de API 401. Met een ingelogde gebruiker zonder Editor- of Admin-rol geeft de API 403.
* In React zien alleen Editor en Admin de knoppen om toe te voegen, te wijzigen en te verwijderen. De API controleert de rol zelf.

## Testrollen: Editor en Admin maken

Iedere nieuwe gebruiker is Gast. Editor en Admin geef ik handmatig in de database (lokaal en op Azure hetzelfde):

1. Registreer eerst een gebruiker, bijvoorbeeld editor@test.nl.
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

Op Azure voer ik het script uit met sqlcmd op sql-jeremiah-pf.database.windows.net (database PortfolioDb). Daarvoor open ik tijdelijk de firewall voor mijn eigen IP-adres en verwijder ik die regel daarna weer:

    az sql server firewall-rule create --resource-group rg-portfolio --server sql-jeremiah-pf --name tijdelijk-laptop --start-ip-address MIJN_IP --end-ip-address MIJN_IP
    az sql server firewall-rule delete --resource-group rg-portfolio --server sql-jeremiah-pf --name tijdelijk-laptop

## Opnieuw publiceren

De workflow .github/workflows/ci-cd.yml start bij elke push naar main, of handmatig via Actions (Run workflow). Hij heeft drie jobs:

1. verify: de backendtests en de React-productiebuild. Mislukt dit, dan wordt er niets gepubliceerd.
2. publish: bouwt de images api en web en zet ze met de commit als tag in Azure Container Registry.
3. deploy: past de migraties toe en werkt de twee container-apps bij.

Opnieuw publiceren is dus: commit, push naar main en kijk in Actions of alle jobs slagen.

De workflow logt in bij Azure met OIDC. Deze secrets staan in GitHub: AZURE_CLIENT_ID, AZURE_TENANT_ID, AZURE_SUBSCRIPTION_ID en SQL_ADMIN_PASSWORD.

## Tests en build

De tests van de API staan in PortfolioApi.Tests (xUnit). Ze starten de API met WebApplicationFactory en sturen echte HTTP-verzoeken. Elke test gebruikt een eigen SQLite-database in het geheugen, dus mijn echte database wordt niet aangeraakt.

    dotnet test
    cd portfolio-web
    npm run build