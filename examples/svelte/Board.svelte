<script lang="ts">
  import "@johnmorrisdotca/kyogijo-stadiums/element/define";

  let { home = 2, away = 3 } = $props();
</script>

<kyogijo-field sport="nhl" orientation="auto" away="USA" home="Canada" away-score={away} home-score={home}></kyogijo-field>
