// External
import { NO_ERRORS_SCHEMA, NgModule } from '@angular/core';

import { DrawerComponent, SIDEDRAWER_DIRECTIVES } from './module';
export { BottomDrawerDirective, DrawerComponent, LeftDrawerDirective, MainContentDirective, RightDrawerDirective, TopDrawerDirective } from './module';

@NgModule({
    imports: [DrawerComponent, ...SIDEDRAWER_DIRECTIVES],
    exports: [DrawerComponent, ...SIDEDRAWER_DIRECTIVES],
    schemas: [NO_ERRORS_SCHEMA]
})
export class DrawerModule {}
