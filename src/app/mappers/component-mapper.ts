import { TextboxComponent } from '../components/textbox/textbox';
import { DropdownComponent } from '../components/dropdown/dropdown';
import { LabelComponent } from '../components/label/label';
import { DefaultControlComponent } from '../components/defaultControl/defaultControl';

export const componentMapper: any = {
    TextBox: TextboxComponent,
    DropDown: DropdownComponent,
    Label: LabelComponent,
    /* Image: ImageComponent,
    Button: ButtonComponent,
    Espacio: EspacioComponent,
    SaltoLinea: SaltoLineaComponent,
    RadioButtonGroup: RadioGroupComponent,
    ValidadorRequeridos: ValidatorComponent, */
    CompCotProtegela: DefaultControlComponent, // de momento genérico
    XML: DefaultControlComponent
};