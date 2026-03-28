import './App.css'
import Card from './components/card'
import Death_Stranding_2 from './assets/Death_Stranding_2.jpg'
import Ghost_of_Tsushima from './assets/Ghost_of_Tsushima.jpg'
import God_of_War from './assets/God_of_War.jpg'
import Shadow_of_the_Colossus from './assets/Shadow_of_the_Colossus.jpg'

function App() {
  return (
    <main>

      <Card 
        titulo="Death Stranding 2: On The Beach" 
        imagem={Death_Stranding_2}
      >
        <p>
          Death Stranding 2: On The Beach se passa anos após o primeiro jogo. Sam Porter Bridges, agora mais velho, une-se a Fragile e à nova organização Drawbridge para expandir a rede quiral.
        </p>
        <p>
          Enquanto enfrenta o retorno de um Higgs transformado e novos perigos ambientais, Sam precisa descobrir se a conexão global foi realmente a escolha certa.
        </p>
      </Card>

      <Card 
        titulo="Ghost of Tsushima" 
        imagem={Ghost_of_Tsushima}
      >
        <p>
          No final do século XIII, o império mongol devastou nações inteiras em sua campanha para conquistar o Oriente. A ilha de Tsushima é tudo o que resta entre o Japão continental e uma frota de invasão mongol massiva liderada pelo implacável general Khotun Khan. À medida que a ilha queima após a primeira onda do ataque, o guerreiro samurai Jin Sakai surge como um dos últimos sobreviventes de seu clã.
        </p>

        <p>
          Jin está decidido a fazer o que for preciso, a qualquer custo, para proteger seu povo e retomar sua terra. Ele deve deixar de lado as tradições que o moldaram como guerreiro para forjar um novo caminho, o caminho do Fantasma, e travar uma guerra pouco convencional pela liberdade de Tsushima. O mistério central gira em torno do sacrifício de sua honra em nome da sobrevivência de seu lar.
        </p>
      </Card>

      <Card 
        titulo="God of War" 
        imagem={God_of_War}
      >
        <p>
          Muitos anos se passaram desde a vingança de Kratos contra os deuses do Olimpo. Agora, ele vive como um homem no reino dos deuses e monstros nórdicos, buscando uma vida de isolamento e paz. No entanto, após a morte de sua esposa, Kratos deve embarcar em uma jornada perigosa com seu jovem filho, Atreus, para espalhar as cinzas dela no pico mais alto de todos os reinos, enquanto enfrenta as responsabilidades de ser pai novamente.
        </p>
        <p>
          Nesta nova realidade, Kratos precisa dominar a fúria que o definiu por tanto tempo e ensinar Atreus a sobreviver em um mundo implacável. Enquanto são perseguidos por divindades nórdicas que veem o "Fantasma de Esparta" como uma ameaça, pai e filho forjam um novo laço, confrontando não apenas monstros lendários, mas também os segredos sombrios do passado de Kratos que ele tanto tentou esconder.
        </p>
      </Card>

      <Card 
        titulo="Shadow of the Colossus" 
        imagem={Shadow_of_the_Colossus}
      >
        <p>
          Shadow of the Colossus acompanha a jornada solitária de Wander, um jovem que entra em uma terra vasta e proibida para trazer uma garota chamada Mono de volta à vida. Para realizar esse milagre, ele faz um pacto com uma entidade misteriosa conhecida como Dormin. O preço é alto: Wander deve percorrer as Terras Proibidas e derrotar dezesseis colossos, criaturas gigantescas e majestosas que guardam o segredo da ressurreição.
        </p>
        <p>
          Montado em seu fiel cavalo, Agro, Wander explora paisagens desoladas e silenciosas, onde cada batalha é um quebra-cabeça épico de escala monumental. À medida que cada colosso cai, a aparência de Wander se torna mais sombria e sua humanidade é colocada à prova. O jogo explora o sacrifício pessoal e a moralidade de uma missão onde a linha entre o herói e o vilão se torna cada vez mais tênue em nome de um amor desesperado.
        </p>
      </Card>

    </main>
  )
}

export default App