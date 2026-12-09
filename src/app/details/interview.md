`What is Angular?`
"Angular is a TypeScript-based framework for building scalable web applications. It provides a complete application development ecosystem including components, dependency injection, routing, forms, HTTP communication, directives, pipes and reactive programming support."

`What is a Component?`
Component Angular application ka basic building block hai.Component generally contain karta hai:
Component
├── TypeScript
├── HTML
├── CSS/SCSS
└── Metadata

`What is computed()?`
"computed() is useful for deriving read-only reactive state from other signals. I use it when a value can be calculated from existing state rather than maintaining duplicate state."

`What is Dependency Injection?`
Angular mein kisi class ki dependency ko manually create karne ke bajay Angular provide/inject karta hai.

Example:
`Service`
@Injectable({
providedIn: 'root'
})
export class UserService {

}
`Component`
export class UserComponent {
private userService = inject(UserService);

}
`Benefits:`
Loose coupling
Reusability
Testing easier
Centralized dependency management

`Observable vs Signal`
"I don't see Signals and Observables as direct replacements for each other. Signals are very useful for reactive application state and synchronous reactive values, while Observables are better suited for asynchronous streams and event-based workflows. In Angular applications I may use both, depending on the problem."

Signal - Current state ko represent karne ke liye excellent.
Observable - Asynchronous/event streams ke liye powerful. It handles:
HTTP
WebSocket
events
multiple async values
RxJS operators
stream transformations

`What is RxJS?`
RxJS = Reactive Extensions for JavaScript. Important Operators:
map
filter
tap
switchMap
mergeMap
concatMap
exhaustMap
debounceTime
distinctUntilChanged
catchError
finalize
takeUntil
shareReplay
combineLatest
forkJoin

`switchMap kya karta hai?`
switchMap ka important behavior:
Previous inner observable ko unsubscribe karke latest request ko follow karta hai.
Search/autocomplete ke liye very common use case.

`Angular Forms — Template-driven vs Reactive Forms`
For simple forms I can use template-driven forms, but for complex enterprise applications I generally prefer reactive forms because validation, dynamic controls and form state are easier to manage programmatically.
