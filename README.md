# TestApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.13.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Create component => 
ng g c <the component name>
```mermaid
flowchart LR
    subgraph UI[Presentation Layer]
        A1[Hotel Owner Portal]
        A2[Property Owner Portal]
        A3[Agent Portal]
        A4[Traveler Marketplace]
        A5[Food Ordering UI]
    end

    subgraph API[API Gateway Layer]
        G1[NestJS Controllers]
        G2[Auth Guards & Interceptors]
    end

    subgraph Services[Service Layer]
        S1[Hotel Service]
        S2[Inventory Service]
        S3[F&B Service]
        S4[Property Marketplace Service]
        S5[Agent Service]
        S6[Sales Service]
        S7[Notification Service]
    end

    subgraph Data[Data Access Layer]
        D1[TypeORM/Prisma Repositories]
        D2[PostgreSQL DB]
    end

    subgraph Infra[Infrastructure Layer]
        I1[Paystack Payment Gateway]
        I2[Google Maps API]
        I3[Gmail API]
        I4[Redis + BullMQ]
        I5[Google Cloud Storage]
    end

    UI --> API --> Services --> Data
    Services --> Infra
```